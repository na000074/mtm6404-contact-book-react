import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../db'

function ContactDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    async function loadContact() {
      setLoading(true)
      setError('')
      setContact(null)
      try {
        const snapshot = await getDoc(doc(db, 'contacts', id))
        if (snapshot.exists()) setContact(snapshot.data())
      } catch (error) {
        setError('Could not load this contact. Check your connection and Firestore permissions.')
      } finally {
        setLoading(false)
      }
    }
    loadContact()
  }, [id])

  async function handleDelete() {
    if (!window.confirm('Delete this contact? This cannot be undone.')) return
    setDeleting(true)
    setError('')
    try {
      await deleteDoc(doc(db, 'contacts', id))
      navigate('/')
    } catch (error) {
      setError('Could not delete this contact. Please try again.')
      setDeleting(false)
    }
  }

  return <div className="narrow">
    <Link className="back-link" to="/">? All contacts</Link>
    <section className="panel">
      {loading && <p role="status">Loading contact…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !contact && !error && <h1>Contact not found</h1>}
      {!loading && contact && <>
        <span className="avatar large" aria-hidden="true">{contact.firstName.charAt(0)}{contact.lastName.charAt(0)}</span>
        <p className="eyebrow">CONTACT DETAILS</p><h1>{contact.firstName} {contact.lastName}</h1>
        <dl><dt>First name</dt><dd>{contact.firstName}</dd><dt>Last name</dt><dd>{contact.lastName}</dd><dt>Email address</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></dl>
        <div className="actions">{!deleting && <Link className="button" to={`/contacts/${id}/edit`}>Edit contact</Link>}<button className="button danger" onClick={handleDelete} disabled={deleting}>{deleting ? 'Deleting…' : 'Delete contact'}</button></div>
      </>}
    </section>
  </div>
}
export default ContactDetails
