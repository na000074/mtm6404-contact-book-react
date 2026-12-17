import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../db'

function ContactList() {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadContacts() {
      try {
        const snapshot = await getDocs(collection(db, 'contacts'))
        const list = snapshot.docs.map((contact) => ({ ...contact.data(), id: contact.id }))
        list.sort((a, b) => a.lastName.toLowerCase().localeCompare(b.lastName.toLowerCase()) || a.firstName.toLowerCase().localeCompare(b.firstName.toLowerCase()))
        setContacts(list)
      } catch (error) {
        setError('Could not load contacts. Check your connection and Firestore permissions.')
      } finally {
        setLoading(false)
      }
    }
    loadContacts()
  }, [])

  const visibleContacts = contacts.filter((contact) =>
    `${contact.firstName} ${contact.lastName}`.toLowerCase().includes(search.trim().toLowerCase())
  )

  return <>
    <div className="page-heading"><div><p className="eyebrow">YOUR PERSONAL DIRECTORY</p><h1>All your people, together.</h1><p>Find a familiar name. Make a new connection.</p></div><Link className="button" to="/contacts/new">+ Add contact</Link></div>
    <section className="panel" aria-label="Contacts">
      <label htmlFor="search">Search contacts</label>
      <input id="search" type="search" placeholder="Search by first or last name…" value={search} onChange={(event) => setSearch(event.target.value)} />
      <div className="list-heading"><h2>Contacts</h2><span>{visibleContacts.length} shown · Last name A–Z</span></div>
      {loading && <p role="status">Loading contacts…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && visibleContacts.length === 0 && <div className="empty"><h3>{contacts.length === 0 ? 'Your directory starts here.' : 'No matching contacts.'}</h3><p>{contacts.length === 0 ? 'Add your first contact to keep their details handy.' : 'Try another first or last name.'}</p></div>}
      {!loading && !error && <ul className="contact-list">{visibleContacts.map((contact) => <li key={contact.id}>
        <span className="avatar" aria-hidden="true">{contact.firstName.charAt(0)}{contact.lastName.charAt(0)}</span>
        <div className="contact-summary"><Link to={`/contacts/${contact.id}`}>{contact.firstName} {contact.lastName}</Link><p>{contact.email}</p></div><span className="arrow" aria-hidden="true">?</span>
      </li>)}</ul>}
    </section>
  </>
}
export default ContactList
