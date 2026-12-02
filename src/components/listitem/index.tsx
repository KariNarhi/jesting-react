import "./styles.scss";

export interface ListItemProps {
  title?: string;
  desc?: string;
}

const ListItem = ({ title, desc }: ListItemProps) => {
  if (!title) {
    return null;
  }

  return (
    <div className="app-card post-card" data-test="listItemComponent">
      <h2 data-test="componentTitle">{title}</h2>
      <div className="post-card__body" data-test="componentDesc">{desc}</div>
    </div>
  );
};

export default ListItem;
