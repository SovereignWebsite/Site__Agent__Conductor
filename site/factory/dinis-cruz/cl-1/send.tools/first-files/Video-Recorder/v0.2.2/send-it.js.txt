/* send-it.js: "Send it". The film goes from this window to a window of SGit Send, which asks the person who sends it, to whom and how (Issues__Send #866, version 1 of the messages).
 *   - only a press opens it, and the film goes to https://send.sgit.ai and nowhere else: the window and the address of each message are checked, and postMessage names the address
 *   - nothing leaves by the network from here (the policy of the page has connect-src 'none'); there is no copy, no address of the film, and no name of the person
 *   - what comes back is one word: taken, sent or not-sent. Never a link, a key or who it went to
 * Send says { is: 'ready', v: 1, load } until the film is there; load is a word of its own for each load of its page. The answer, once for each load: { is: 'file', v: 1, file } with a
 * port, and the words come over the newest port. So the film is there again when the person changes the persona on Send, which loads that page once more. */
const SEND = 'https://send.sgit.ai', PAGE = SEND + '/take/', PATIENCE = 20_000

/** To be called in the press itself, or the browser does not open the window. tell(state, why) is called at each step; states: opening, blocked, no-answer, given, taken, sent, not-sent.
 *  Gives { front(), over() }, or null when no window came. After sent or not-sent it is over. */
export function sendIt(file, tell) {
    const other = window.open(PAGE, '_blank')
    if (!other) { tell('blocked'); return null }
    const loads = new Set(); let port = null, over = false
    const end = (state, why) => { if (over) return; over = true; clearInterval(watch); clearTimeout(slow); window.removeEventListener('message', hear); port?.close(); tell(state, why) }
    const hear = e => {
        if (over || e.source !== other || e.origin !== SEND || e.data?.is !== 'ready' || e.data.v !== 1) return
        const load = e.data.load ?? ''; if ((load !== '' && !/^[0-9a-f]{32}$/.test(load)) || loads.has(load)) return
        loads.add(load); clearTimeout(slow); port?.close(); const { port1, port2 } = new MessageChannel(); port = port1; port1.onmessage = word
        other.postMessage({ is: 'file', v: 1, file }, SEND, [port2]); tell('given')
    }
    const word = ({ data, target }) => {
        if (over || target !== port) return          // a word of the page before the last load
        if (data?.is === 'taken') tell('taken'); else if (data?.is === 'sent') end('sent')
        else if (data?.is === 'not-sent') end('not-sent', ['closed', 'stopped', 'large'].includes(data.why) ? data.why : 'stopped')
    }
    window.addEventListener('message', hear)
    const watch = setInterval(() => { if (other.closed) { clearInterval(watch); setTimeout(end, 800, 'not-sent', 'closed') } }, 500)          // a last word, "sent", may still be on its way
    const slow = setTimeout(() => tell('no-answer'), PATIENCE)          // it goes on listening: a slow page may still come
    tell('opening')
    return { front: () => other.focus(), over: () => over }
}

const SAYS = { opening: 'Send opens in a new tab.', blocked: 'Your browser did not open Send. Allow new tabs for this site, or save the film.', 'no-answer': 'Send does not answer. Save the film, and choose it on send.sgit.ai.', given: 'The film goes to Send.',
    taken: 'Send has the film. Choose there how it goes.', sent: 'Sent. The film is still here too.', closed: 'Send was closed, and the film was not sent. It is still here.', stopped: 'The film was not sent. It is still here.', large: 'The film is too large for Send. Save it.' }

/** The button and what it says. film() gives the File of now; sent() is called when Send says that it was sent. */
export function sendButton(film, sent) {
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'rec-btn rec-btn--dl vr-send', textContent: 'Send it' }), says = Object.assign(document.createElement('p'), { className: 'vr-note vr-send-says' })
    says.setAttribute('role', 'status'); button.setAttribute('aria-description', 'With SGit Send, in a new tab'); let now = null
    button.addEventListener('click', () => {
        if (now && !now.over()) return now.front()          // one window for one film: a second press brings it to the front
        now = sendIt(film(), (state, why) => { says.textContent = SAYS[why] ?? SAYS[state]; says.dataset.state = state; button.textContent = state === 'given' || state === 'taken' ? 'Back to Send' : 'Send it'; if (state === 'sent') sent() })
    })
    return { button, says }
}
