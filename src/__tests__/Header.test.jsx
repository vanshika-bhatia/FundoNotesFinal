import React from 'react';
import { mount } from 'enzyme';
import { Provider } from 'react-redux';
import SearchBar from '../components/Header/SearchBar';
import { createTestStore } from '../testUtils';

describe('Header & SearchBar Component (Enzyme Mount & Redux Testing)', () => {
  let store;

  beforeEach(() => {
    store = createTestStore({
      ui: {
        searchQuery: 'Fundoo Initial',
        isSidebarOpen: true,
        viewMode: 'grid',
        showProfilerHUD: false,
        showStorageModal: false,
        profilerMetrics: {
          id: 'test',
          phase: 'idle',
          actualDuration: 0,
          baseDuration: 0,
          renderCount: 0,
          lastCommitTime: 0
        }
      }
    });
  });

  it('should render search input with value from Redux store', () => {
    const wrapper = mount(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input = wrapper.find('input.search-input');
    expect(input.exists()).toBe(true);
    expect(input.prop('value')).toBe('Fundoo Initial');
  });

  it('should render clear button when search query exists', () => {
    const wrapper = mount(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    expect(wrapper.find('.search-clear-btn').exists()).toBe(true);
  });

  it('should dispatch setSearchQuery on input change and update store', () => {
    const wrapper = mount(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input = wrapper.find('input.search-input');
    input.simulate('change', { target: { value: 'New Search Term' } });

    expect(store.getState().ui.searchQuery).toBe('New Search Term');
  });

  it('should dispatch clearSearchQuery when clear button is clicked', () => {
    const wrapper = mount(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const clearBtn = wrapper.find('.search-clear-btn');
    clearBtn.simulate('click');

    expect(store.getState().ui.searchQuery).toBe('');
  });
});
