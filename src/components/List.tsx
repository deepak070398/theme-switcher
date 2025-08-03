import React from 'react';

interface ListProps {
  items: string[];
}

const List: React.FC<ListProps> = ({ items }) => {
  return (
    <ul style={styles.list}>
      {items.map((item, index) => (
        <li key={index} style={styles.listItem}>
          {item}
        </li>
      ))}
    </ul>
  );
};

const styles = {
  list: {
    listStyleType: 'disc',
    paddingLeft: '20px',
  } as React.CSSProperties,
  listItem: {
    marginBottom: '8px',
    fontSize: '16px',
    color: '#333',
  } as React.CSSProperties,
};

export default List;
