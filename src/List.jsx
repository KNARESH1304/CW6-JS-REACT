import React, { Component } from 'react';

/**
 * List
 * Presentational component: receives `items` via props and renders them
 * with map(). Each row uses the item's stable `id` as its key (never the
 * array index), so React can track identity across filtering.
 */
class List extends Component {
  render() {
    const { items } = this.props;

    if (items.length === 0) {
      return <p className="empty-state">No items match your search.</p>;
    }

    return (
      <ul className="produce-list">
        {items.map((item) => (
          <li key={item.id} className="produce-item">
            <span className="produce-name">{item.name}</span>
            <span className={`produce-type type-${item.type.toLowerCase()}`}>{item.type}</span>
          </li>
        ))}
      </ul>
    );
  }
}

List.defaultProps = {
  items: [],
};

export default List;
