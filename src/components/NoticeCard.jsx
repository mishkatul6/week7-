import Button from './Button';

/**
 * Reusable card displaying a notice with category badge, date, summary, and Read More action.
 */
function NoticeCard({ notice, onReadMore }) {
  return (
    <article className="card notice-card">
      <div className="notice-card-top">
        <span className="badge badge-primary">{notice.category}</span>
        <span className="notice-date">{notice.date}</span>
      </div>

      <h3 className="card-title">{notice.title}</h3>
      <p className="card-text">{notice.description}</p>

      <div className="card-footer">
        <span className="notice-meta-label">YSSE Notice</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onReadMore && onReadMore(notice)}
        >
          Read More
        </Button>
      </div>
    </article>
  );
}

export default NoticeCard;
