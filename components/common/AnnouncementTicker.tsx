
import React from 'react';
import { ANNOUNCEMENTS } from '../../constants';

const AnnouncementTicker: React.FC = () => {
  return (
    <div className="bg-secondary text-white py-2 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {ANNOUNCEMENTS.concat(ANNOUNCEMENTS).map((announcement, index) => (
          <span key={index} className="mx-8 text-sm">
            <i className="fas fa-bullhorn mr-2"></i> {announcement.title}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AnnouncementTicker;
