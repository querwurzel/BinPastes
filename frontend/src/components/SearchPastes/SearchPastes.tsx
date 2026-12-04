import {Component, Show, For} from 'solid-js';
import type {JSX} from '@solidjs/web';
import {PasteSearchView} from '../../api/model/PasteSearchView';
import {toDateTimeString} from '../../datetime/DateTimeUtil';
import styles from "./searchPastes.module.css";

type SearchPastesProps = {
  term: string | null
  pastes: Array<PasteSearchView>
  onSearchPastes: (term: string) => void
}

const SearchPastes: Component<SearchPastesProps> = (props): JSX.Element => {

  let searchInput!: HTMLInputElement;

  function submitOnClick(e: Event) {
    e.preventDefault();

    if (searchInput.value?.length >= 3) {
      props.onSearchPastes(searchInput.value);
    }
  }

  function submitOnEnter(e: Event) {
    if (e instanceof KeyboardEvent && e.key === "Enter") {
      submitOnClick(e);
    }
  }

  return (
    <>
      <form autocomplete="off" class={styles.searchForm} onSubmit={submitOnClick}>
        <fieldset>
          <input ref={searchInput} onKeyUp={submitOnEnter} name="term" value={props.term ?? ''} type="search" required minlength="3" maxlength="25" placeholder="Search for pastes" autofocus />
          <input type="submit" value="Search"/>
          <input type="reset" value="Reset"/>
        </fieldset>
      </form>

      <Show when={props.term}>
      <div class={styles.searchResults}>
        <Show when={props.pastes.length} fallback={<strong class={styles.item}>Nothing found</strong>}>
        <ol>
          <For each={props.pastes}>{item =>
          <li class={styles.item}>
            <p><a href={'/paste/' + item.id}>{item.title || 'Untitled' }</a></p>
            <div>
              <span><strong>Created:</strong> <time>{toDateTimeString(item.dateCreated)}</time></span>
              <span> | </span>
              <span><strong>Expires:</strong> <time>{item.dateOfExpiry ? toDateTimeString(item.dateOfExpiry) : 'Never'}</time></span>
              <span> | </span>
              <span><strong>Size:</strong> {item.sizeInBytes}&nbsp;bytes</span>
            </div>
            <pre><i>“{item.highlight} [..]”</i></pre>
          </li>
          }
          </For>
        </ol>
        </Show>
      </div>
      </Show>
    </>
  )
}

export default SearchPastes
