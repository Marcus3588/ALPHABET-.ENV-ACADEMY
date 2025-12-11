import { useState } from 'react';
import type { EmergencyBroadcast } from '../types';
import Button from '../../../../components/ui/Button';
import Icon from '../../../../components/ui/Icon';
import SMSStatusIndicator from '../../../../components/ui/SMSStatusIndicator';

interface EmergencyBroadcastPanelProps {
  recentBroadcasts: EmergencyBroadcast[];
  onSendBroadcast: (message: string, recipientType: string) => void;
}

const EmergencyBroadcastPanel = ({ recentBroadcasts, onSendBroadcast }: EmergencyBroadcastPanelProps) => {
  const [message, setMessage] = useState('');
  const [recipientType, setRecipientType] = useState('all_parents');
  const [showComposer, setShowComposer] = useState(false);

  const handleSend = () => {
    if (message.trim()) {
      onSendBroadcast(message, recipientType);
      setMessage('');
      setShowComposer(false);
    }
  };

  const getStatusFromBroadcast = (broadcast: EmergencyBroadcast): 'sent' | 'delivered' | 'failed' => {
    if (broadcast.status === 'completed') return 'delivered';
    if (broadcast.status === 'failed') return 'failed';
    return 'sent';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Emergency Broadcast
            </h2>
            <p className="text-xs text-muted-foreground">Send urgent messages to all parents</p>
          </div>
        </div>
        <Button
          variant="outline"
          iconName="Send"
          iconPosition="left"
          onClick={() => setShowComposer(!showComposer)}
        >
          New Broadcast
        </Button>
      </div>

      {showComposer && (
        <div className="mb-6 p-4 bg-muted/50 rounded-lg border border-border">
          <div className="mb-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Recipient Group
            </label>
            <select
              value={recipientType}
              onChange={(e) => setRecipientType(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all_parents">All Parents</option>
              <option value="primary_parents">Primary Section Parents</option>
              <option value="secondary_parents">Secondary Section Parents</option>
              <option value="specific_class">Specific Class</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Emergency Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your emergency message here..."
              rows={4}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {message.length} / 160 characters
            </p>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowComposer(false);
                setMessage('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Send"
              iconPosition="left"
              onClick={handleSend}
            >
              Send to All
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">Recent Broadcasts</h3>
        {recentBroadcasts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="MessageSquare" size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No recent broadcasts</p>
          </div>
        ) : (
          recentBroadcasts.map((broadcast) => (
            <SMSStatusIndicator
              key={broadcast.id}
              status={getStatusFromBroadcast(broadcast)}
              recipient={`${broadcast.recipientCount} parents`}
              timestamp={broadcast.timestamp}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default EmergencyBroadcastPanel;