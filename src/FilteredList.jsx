import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';
import List from './List';

const TYPES = ['All', 'Fruit', 'Vegetable'];

/**
 * FilteredList
 * Owns two pieces of state (search text and type) and combines them with
 * AND logic: an item is shown only if it matches BOTH. The type "All"
 * bypasses the type check. The `items` prop is never mutated.
 */
class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: '',
      type: 'All',
    };
  }

  onSearch = (event) => {
    this.setState({ search: event.target.value.trim().toLowerCase() });
  };

  // Called by the dropdown with the selected eventKey.
  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  };

  filterItem = (item) => {
    const matchesSearch = item.name.toLowerCase().includes(this.state.search);
    const matchesType = this.state.type === 'All' || item.type === this.state.type;
    return matchesSearch && matchesType;
  };

  render() {
    const visible = this.props.items.filter(this.filterItem);

    return (
      <section className="filtered-list" aria-labelledby="filter-heading">
        <h2 id="filter-heading">Produce Finder</h2>

        <div className="filter-controls">
          <div className="search-field">
            <label htmlFor="search-input" className="form-label">Search</label>
            <input
              id="search-input"
              type="search"
              className="form-control"
              placeholder="Type a name..."
              onChange={this.onSearch}
            />
          </div>

          <div className="type-field">
            <span className="form-label d-block">Type</span>
            <DropdownButton
              id="type-dropdown"
              variant="outline-secondary"
              title={`Type: ${this.state.type}`}
              onSelect={this.onFilter}
            >
              {TYPES.map((t) => (
                <Dropdown.Item key={t} eventKey={t} active={this.state.type === t}>
                  {t}
                </Dropdown.Item>
              ))}
            </DropdownButton>
          </div>
        </div>

        <p className="result-count" aria-live="polite">
          Showing {visible.length} of {this.props.items.length} items
        </p>

        <List items={visible} />
      </section>
    );
  }
}

FilteredList.defaultProps = {
  items: [],
};

export default FilteredList;
