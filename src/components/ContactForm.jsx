import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { collection, doc, getDoc, addDoc, updateDoc } from 'firebase/firestore'
import { db } from '../db'

function ContactForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(Boolean(id))
  const [available, setAvailable] = useState(!id)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    async function loadContact() {
      setLoading(true)
      setAvailable(false)
      setError('')
      try {
        const snapshot = await getDoc(doc(db, 'contacts', id))
        if (snapshot.exists()) {
          const contact = snapshot.data()
          setFirstName(contact.firstName)
          setLastName(contact.lastName)
          setEmail(contact.email)
          setAvailable(true)
        } else setError('Contact not found.')
      } catch (error) {
        setError('Could not load this contact. Check your connection and Firestore permissions.')
      } finally {
        setLoading(false)
      }
    }
    loadContact()
  }, [id])

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setError('Please complete every field. Names cannot contain only spaces.')
      return
    }
    setSaving(true)
    setError('')
    const contact = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() }
    try {
      if (id) {
        await updateDoc(doc(db, 'contacts', id), contact)
        navigate(`/contacts/${id}`)
      } else {
        const newContact = await addDoc(collection(db, 'contacts'), contact)
        navigate(`/contacts/${newContact.id}`)
      }
    } catch (error) {
      setError('Could not save this contact. Check your connection and Firestore permissions, then try again.')
      setSaving(false)
    }
  }

  const cancelPath = id ? `/contacts/${id}` : '/'
  return <div className="narrow">
    <Link className="back-link" to={cancelPath}>? {id ? 'Contact details' : 'All contacts'}</Link>
    <section className="panel"><p className="eyebrow">{id ? 'KEEP THINGS UP TO DATE' : 'MAKE A NEW CONNECTION'}</p><h1>{id ? 'Edit contact' : 'Add a contact'}</h1><p>Just the essentials, all in one place. All fields are required.</p>
      {loading && <p role="status">Loading contact…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && available && <form onSubmit={handleSubmit}><fieldset disabled={saving}>
        <label htmlFor="firstName">First name</label><input id="firstName" autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} required />
        <label htmlFor="lastName">Last name</label><input id="lastName" autoComplete="family-name" value={lastName} onChange={(event) => setLastName(event.target.value)} required />
        <label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <div className="actions"><button className="button" type="submit">{saving ? 'Saving…' : 'Save contact'}</button>{!saving && <Link className="button secondary" to={cancelPath}>Cancel</Link>}</div>
      </fieldset></form>}
    </section>
  </div>
}
export default ContactForm
