/* One dish line: name · lent badge · dotted leader · price, English underneath */
export default function MenuRow({ row }) {
  const [gr, en, price, lent] = row;
  return (
    <div className="mrow">
      <div className="mrow__top">
        <span className="mrow__name">{gr}</span>
        {lent ? <span className="lent">ΝΗΣΤΙΣΙΜΟ</span> : null}
        <span className="mrow__dots" />
        <span className="mrow__price">{price}</span>
      </div>
      <div className="mrow__en">{en}</div>
    </div>
  );
}
