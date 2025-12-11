import type { TeacherMessage } from '../types';

interface TeacherMessagesCardProps {
  messages: TeacherMessage[];
  onViewAll: () => void;
}

const TeacherMessagesCard = ({ messages, onViewAll }: TeacherMessagesCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Teacher Messages
        </h3>
        <button
          onClick={onViewAll}
          className="text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
        >
          View All
        </button>
      </div>

      <div className="space-y-3">
        {messages.slice(0, 3).map((message) => (
          <div
            key={message.id}
            className={`p-3 rounded-md border transition-colors duration-200 hover:bg-muted/50 cursor-pointer ${
              message.read ? 'bg-background border-border' : 'bg-primary/5 border-primary/20'
            }`}
          >
            <div className="flex gap-3">
              <img
                src={message.teacherAvatar}
                alt={message.teacherAvatarAlt}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {message.teacherName}
                    </p>
                    <p className="text-xs text-muted-foreground">{message.subject}</p>
                  </div>
                  {!message.read && (
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full"></div>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-1">
                  {message.message}
                </p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span>🕐</span>
                  <span>
                    {new Date(message.timestamp).toLocaleString('en-GB', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherMessagesCard;