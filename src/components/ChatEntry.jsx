import './ChatEntry.css';
import PropTypes from 'prop-types';
import TimeStamp from './TimeStamp';

const ChatEntry = (props) => {
  const onLikeButtonClick = () => {
    props.onLikeToggle(props.id);
  };

  const heart = props.liked ? '❤️' : '🤍';

  return (
  <article className="chat-entry local">
    <h2 className="entry-name">{props.sender}</h2>
    <section className="entry-bubble">
     <p>{props.body}</p>
     <p className="entry-time">
       <TimeStamp time={props.timeStamp} />
      </p>
      <button className="like" onClick={onLikeButtonClick}>{heart}</button>    </section>
  </article>
);  
};

ChatEntry.propTypes = {
    id: PropTypes.number,
  sender: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  liked: PropTypes.bool,
  onLikeToggle: PropTypes.func,
};


export default ChatEntry;
