import {createMemo, Loading} from 'solid-js';
import type {JSX} from '@solidjs/web';
import {useSearchParams} from '@solidjs/router';
import ApiClient from '../api/client';
import type {PasteSearchView} from '../api/model/PasteSearchView';
import SearchPastes from '../components/SearchPastes/SearchPastes';
import Spinner from '../components/Spinner/Spinner';

const Search: () => JSX.Element = () => {

  const [searchTerm, setSearchTerm] = useSearchParams();

  const pastes = createMemo<Array<PasteSearchView>>(() => {
    const term = effectiveTerm();
    return term ? ApiClient.searchAll(term) : [];
  });

  function effectiveTerm(): string | undefined {
    return (searchTerm.q && searchTerm.q.length >= 3) ? searchTerm.q.toString() : undefined;
  }

  function updateSearchTerm(term: string) {
    setSearchTerm({q: term})
  }

  return (
    <Loading fallback={<Spinner />}>
      <SearchPastes term={effectiveTerm()} pastes={pastes()} onSearchPastes={updateSearchTerm} />
    </Loading>
  )
}

export default Search;
