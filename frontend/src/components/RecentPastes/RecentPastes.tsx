import {createStore, Errored, For, Loading, onCleanup, onSettled, refresh, Show} from 'solid-js';
import type {JSX} from '@solidjs/web';
import ApiClient from '../../api/client';
import {PasteListView} from '../../api/model/PasteListView';
import {AppContext} from '../../AppContext';
import {relativeDiffLabel, toDateTimeString} from '../../datetime/DateTimeUtil';
import {Lock, Infinity} from '../../assets/Vectors';
import styles from './recentPastes.module.css';

const RecentPastes: () => JSX.Element = () => {

  const [pastes, setPastes] = createStore<Array<PasteListView>>(() => ApiClient.findAll(), []);

  let intervalHandle: number | undefined;

  onSettled(() => {
    startSchedule();

    AppContext.onPasteCreated((paste) => {
      restartSchedule();

      const newItem: PasteListView = {
        id: paste.id,
        title: paste.title,
        dateCreated: paste.dateCreated,
        dateOfExpiry: paste.dateOfExpiry,
        isEncrypted: paste.isEncrypted,
        isPermanent: paste.isPermanent,
        sizeInBytes: paste.sizeInBytes
      };
      setPastes(draft => { draft.unshift(newItem) });
    });

    AppContext.onPasteDeleted((paste) => {
      restartSchedule();
      setPastes(draft => draft.filter(item => item.id !== paste.id));
    });
  })

  onCleanup(() => stopSchedule());

  function refetch() {
    refresh(pastes);
  }

  function manualRefetch() {
    restartSchedule();
    refetch();
  }

  function startSchedule() {
    intervalHandle = window.setInterval(refetch, 60_000);
  }

  function stopSchedule() {
    window.clearInterval(intervalHandle);
  }

  function restartSchedule() {
    stopSchedule();
    startSchedule();
  }

  return (
    <div class={styles.recentPastes}>

      <Errored fallback={<h2>Loading ..</h2>}>
        <Loading>
          <h2>
            <strong>
              <Show when={pastes.length} fallback={"Nothing pasted yet"}>
              Last {pastes.length} pastes
              </Show>
            </strong>
            &nbsp;
            <span class={styles.refetch} onClick={manualRefetch}>↻</span>
          </h2>

          <a class={styles.searchLink} href={'/paste/search'}>Search all pastes</a>

          <ol>
            <For each={pastes}>{item =>
            <li class={styles.item}>
              <p><a href={'/paste/' + item.id}>{item.title || 'Untitled' }</a> <Show when={item.isPermanent}><span title="Permanent"><Infinity/></span></Show> <Show when={item.isEncrypted}><span title="Encrypted"><Lock/></span></Show></p>
              <p><strong>Created:</strong> <time title={toDateTimeString(item.dateCreated)}>{relativeDiffLabel(item.dateCreated)}</time><span> | </span><strong>Size:</strong>{item.sizeInBytes}&nbsp;bytes</p>
            </li>
            }
            </For>
          </ol>
        </Loading>
      </Errored>
    </div>
  )
}

export default RecentPastes
