import React from 'react';
import { Trade } from '../types';

interface TradeCardProps {
  trade: Trade;
  currentUserId: string;
  onViewDetails: (tradeId: string) => void;
  onConfirm?: (tradeId: string) => void;
  onComplete?: (tradeId: string) => void;
  onCancel?: (tradeId: string) => void;
}

const TradeCard: React.FC<TradeCardProps> = ({
  trade,
  currentUserId,
  onViewDetails,
  onConfirm,
  onComplete,
  onCancel,
}) => {
  const getStatusBadge = (status: Trade['status']) => {
    const styles: Record<string, string> = {
      proposed: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-purple-100 text-purple-800',
      completed: 'bg-green-100 text-green-800',
      disputed: 'bg-red-100 text-red-800',
      cancelled: 'bg-earth-100 text-earth-800',
    };
    return styles[status] || styles['proposed'];
  };

  const formatStatus = (status: string) => {
    return status.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const isParticipant = trade.participants.some(
    (p) => p.userId === currentUserId
  );

  const myParticipant = trade.participants.find(
    (p) => p.userId === currentUserId
  );

  const allConfirmed = trade.participants.every((p) => p.confirmed);
  const allCompleted = trade.participants.every((p) => p.completed);

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-earth-800">
            {trade.type === 'chain' ? 'Multi-Party Trade Chain' : 'Direct Trade'}
          </h3>
          <p className="text-sm text-earth-500">
            {new Date(trade.proposedAt).toLocaleDateString()}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(trade.status)}`}>
          {formatStatus(trade.status)}
        </span>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-earth-700 mb-2">Participants:</h4>
        <div className="space-y-2">
          {trade.participants.map((participant, index) => (
            <div
              key={participant.userId}
              className={`flex items-center justify-between p-2 rounded-lg ${
                participant.userId === currentUserId
                  ? 'bg-primary-50 border border-primary-200'
                  : 'bg-earth-50'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-earth-800">
                  {participant.username}
                </span>
                {trade.type === 'chain' && (
                  <span className="text-xs text-earth-500">
                    (Position {index + 1})
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-earth-600">
                  Offering: {participant.offering.name}
                </span>
                <span className="text-earth-400">→</span>
                <span className="text-earth-600">
                  Receiving: {participant.receiving.name}
                </span>
                {participant.confirmed && (
                  <span className="text-green-600">✓ Confirmed</span>
                )}
                {participant.completed && (
                  <span className="text-green-600">✓ Completed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-earth-100">
        <div className="text-sm text-earth-600">
          <span>🌱 Root Points: {trade.rootPointsExchanged}</span>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => onViewDetails(trade._id)}
            className="btn-secondary text-sm"
          >
            View Details
          </button>

          {trade.status === 'proposed' && isParticipant && !myParticipant?.confirmed && (
            <button
              onClick={() => onConfirm?.(trade._id)}
              className="btn-primary text-sm"
            >
              Confirm Trade
            </button>
          )}

          {trade.status === 'confirmed' && isParticipant && !myParticipant?.completed && (
            <button
              onClick={() => onComplete?.(trade._id)}
              className="btn-primary text-sm"
            >
              Mark Complete
            </button>
          )}

          {trade.status === 'proposed' && isParticipant && (
            <button
              onClick={() => onCancel?.(trade._id)}
              className="px-4 py-2 text-sm text-red-600 hover:text-red-700 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TradeCard;
