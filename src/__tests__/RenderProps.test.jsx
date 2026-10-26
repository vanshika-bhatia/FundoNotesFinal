import React from 'react';
import { mount } from 'enzyme';
import FilteredNotesRenderer from '../components/RenderProps/FilteredNotesRenderer';

describe('Render Props Pattern: FilteredNotesRenderer', () => {
  const mockNotes = [
    {
      id: '1',
      title: 'React Redux Setup',
      description: 'Configure store and slices',
      isPinned: true,
      isArchived: false,
      isTrash: false,
      labels: ['React', 'Work'],
      collaborators: [{ email: 'alice@fundoo.org', name: 'Alice' }]
    },
    {
      id: '2',
      title: 'Grocery List',
      description: 'Apples, oranges, milk',
      isPinned: false,
      isArchived: false,
      isTrash: false,
      labels: ['Personal'],
      collaborators: []
    },
    {
      id: '3',
      title: 'Archived Spec',
      description: 'Old design document',
      isPinned: false,
      isArchived: true,
      isTrash: false,
      labels: ['Work'],
      collaborators: []
    },
    {
      id: '4',
      title: 'Deleted Note',
      description: 'In trash bin',
      isPinned: false,
      isArchived: false,
      isTrash: true,
      labels: [],
      collaborators: []
    }
  ];

  it('should pass filtered active notes and separate pinned vs other notes to render callback', () => {
    let capturedProps = null;

    mount(
      <FilteredNotesRenderer notes={mockNotes} filterType="notes">
        {(props) => {
          capturedProps = props;
          return <div id="rendered-output">Rendered {props.totalCount}</div>;
        }}
      </FilteredNotesRenderer>
    );

    expect(capturedProps).not.toBeNull();
    // Only active non-archived non-trash notes (id: 1, 2)
    expect(capturedProps.totalCount).toBe(2);
    expect(capturedProps.pinnedNotes.length).toBe(1);
    expect(capturedProps.pinnedNotes[0].id).toBe('1');
    expect(capturedProps.otherNotes.length).toBe(1);
    expect(capturedProps.otherNotes[0].id).toBe('2');
  });

  it('should filter notes based on live search query', () => {
    let capturedProps = null;

    mount(
      <FilteredNotesRenderer
        notes={mockNotes}
        filterType="notes"
        searchQuery="Grocery"
      >
        {(props) => {
          capturedProps = props;
          return null;
        }}
      </FilteredNotesRenderer>
    );

    expect(capturedProps.totalCount).toBe(1);
    expect(capturedProps.filteredNotes[0].title).toBe('Grocery List');
  });

  it('should filter notes by label', () => {
    let capturedProps = null;

    mount(
      <FilteredNotesRenderer
        notes={mockNotes}
        filterType="label"
        labelFilter="React"
      >
        {(props) => {
          capturedProps = props;
          return null;
        }}
      </FilteredNotesRenderer>
    );

    expect(capturedProps.totalCount).toBe(1);
    expect(capturedProps.filteredNotes[0].title).toBe('React Redux Setup');
  });

  it('should support the explicit render prop as well as children as function', () => {
    const renderCallback = jest.fn((props) => <span>Count: {props.totalCount}</span>);

    const wrapper = mount(
      <FilteredNotesRenderer notes={mockNotes} filterType="archive" render={renderCallback} />
    );

    expect(renderCallback).toHaveBeenCalled();
    expect(wrapper.find('span').text()).toBe('Count: 1');
  });
});
