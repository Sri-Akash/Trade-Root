import networkx as nx
from typing import List, Dict, Any, Optional, Tuple
from app.models.schemas import User, Skill
from app.core.config import settings


class TradeMatcher:
    """
    Smart matching algorithm for detecting trade opportunities including:
    - Direct 1:1 matches
    - Multi-party circular chains (2-10 parties)
    """
    
    def __init__(self):
        self.max_chain_depth = settings.MAX_CHAIN_DEPTH
    
    async def find_direct_matches(
        self, 
        user: User, 
        nearby_users: List[User]
    ) -> List[Dict[str, Any]]:
        """Find direct 1:1 trade matches"""
        matches = []
        
        for other_user in nearby_users:
            if other_user.id == user.id:
                continue
            
            # Check if user's wanted skills match other's offered skills
            for wanted in user.skills_wanted:
                for offered in other_user.skills_offered:
                    if self._skills_match(wanted, offered):
                        # Check reverse - if other wants what user offers
                        for other_wanted in other_user.skills_wanted:
                            for user_offered in user.skills_offered:
                                if self._skills_match(other_wanted, user_offered):
                                    matches.append({
                                        "type": "direct",
                                        "participant1": {
                                            "user_id": user.id,
                                            "username": user.username,
                                            "offering": user_offered.dict(),
                                            "receiving": offered.dict()
                                        },
                                        "participant2": {
                                            "user_id": other_user.id,
                                            "username": other_user.username,
                                            "offering": offered.dict(),
                                            "receiving": other_wanted.dict()
                                        },
                                        "confidence": self._calculate_confidence(
                                            user, other_user, wanted, offered
                                        ),
                                        "distance": self._calculate_distance(
                                            user.location, other_user.location
                                        )
                                    })
        
        return matches
    
    async def find_chain_trades(
        self,
        user: User,
        nearby_users: List[User]
    ) -> List[Dict[str, Any]]:
        """
        Find multi-party circular trade chains using graph theory.
        Uses NetworkX to detect cycles in the trade possibility graph.
        """
        # Build directed graph
        G = nx.DiGraph()
        
        # Add all users as nodes
        all_users = [user] + nearby_users
        user_map = {u.id: u for u in all_users}
        G.add_nodes_from([u.id for u in all_users])
        
        # Add edges where one user wants what another offers
        for u1 in all_users:
            for u2 in all_users:
                if u1.id != u2.id:
                    for wanted in u1.skills_wanted:
                        for offered in u2.skills_offered:
                            if self._skills_match(wanted, offered):
                                G.add_edge(u1.id, u2.id, 
                                         skill_wanted=wanted.dict(),
                                         skill_offered=offered.dict())
        
        # Find all simple cycles (circular trades)
        chains = []
        try:
            cycles = list(nx.simple_cycles(G))
            
            for cycle in cycles:
                if len(cycle) > self.max_chain_depth:
                    continue
                
                if user.id not in cycle:
                    continue
                
                # Build chain trade details
                participants = []
                for i, user_id in enumerate(cycle):
                    current_user = user_map[user_id]
                    next_user_id = cycle[(i + 1) % len(cycle)]
                    next_user = user_map[next_user_id]
                    
                    # Find matching skills
                    offering_skill = None
                    receiving_skill = None
                    
                    for offered in current_user.skills_offered:
                        for wanted in next_user.skills_wanted:
                            if self._skills_match(wanted, offered):
                                offering_skill = offered
                                receiving_skill = wanted
                                break
                        if offering_skill:
                            break
                    
                    if offering_skill and receiving_skill:
                        participants.append({
                            "user_id": current_user.id,
                            "username": current_user.username,
                            "offering": offering_skill.dict(),
                            "receiving": receiving_skill.dict()
                        })
                
                if len(participants) == len(cycle):
                    chains.append({
                        "type": "chain",
                        "participants": participants,
                        "chain_length": len(cycle),
                        "confidence": self._calculate_chain_confidence(participants),
                    })
        except nx.NetworkXError:
            pass
        
        return chains
    
    def _skills_match(self, wanted: Skill, offered: Skill) -> bool:
        """Check if skills are compatible for trade"""
        # Same category or related categories
        return wanted.category == offered.category
    
    def _calculate_confidence(
        self, 
        user1: User, 
        user2: User,
        skill1: Skill,
        skill2: Skill
    ) -> float:
        """Calculate match confidence score (0-1)"""
        score = 0.5  # Base score
        
        # Reputation factor
        score += min(user1.reputation, user2.reputation) / 20  # Max +0.5
        
        # Skill level compatibility
        level_diff = abs(
            list(SkillLevel).index(skill1.level) - 
            list(SkillLevel).index(skill2.level)
        )
        score -= level_diff * 0.1  # Penalty for level mismatch
        
        return min(max(score, 0), 1)
    
    def _calculate_chain_confidence(self, participants: List[Dict]) -> float:
        """Calculate confidence score for chain trade"""
        if not participants:
            return 0
        
        avg_score = sum(
            p.get("confidence", 0.5) for p in participants
        ) / len(participants)
        
        # Slight penalty for longer chains (coordination complexity)
        chain_penalty = (len(participants) - 2) * 0.05
        
        return max(avg_score - chain_penalty, 0)
    
    def _calculate_distance(
        self, 
        loc1: Any, 
        loc2: Any
    ) -> float:
        """Calculate distance between two locations in km using Haversine formula"""
        from math import radians, sin, cos, sqrt, atan2
        
        R = 6371  # Earth's radius in km
        
        lat1, lon1 = radians(loc1.coordinates[1]), radians(loc1.coordinates[0])
        lat2, lon2 = radians(loc2.coordinates[1]), radians(loc2.coordinates[0])
        
        dlon = lon2 - lon1
        dlat = lat2 - lat1
        
        a = sin(dlat / 2)**2 + cos(lat1) * cos(lat2) * sin(dlon / 2)**2
        c = 2 * atan2(sqrt(a), sqrt(1 - a))
        
        return round(R * c, 2)


trade_matcher = TradeMatcher()
