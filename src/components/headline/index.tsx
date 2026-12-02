import "./styles.scss";

export interface Person {
  fName: string;
  lName: string;
  email: string;
  age: number;
  onlineStatus: boolean;
}

export interface HeadlineProps {
  header?: string;
  desc?: string;
  tempArr?: Person[];
}

const Headline = ({ header, desc }: HeadlineProps) => {
  if (!header) {
    return null;
  }

  return (
    <div className="headline" data-test="headlineComponent">
      <h1 className="app-title" data-test="header">{header}</h1>
      <p data-test="desc">{desc}</p>
    </div>
  );
};

export default Headline;
