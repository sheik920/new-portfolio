import { useRef, useState } from 'react';
const ContactForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [success, setSuccess] = useState('');
    const [isSending, setIsSending] = useState(false);

    const handelName = (e) => {
        setName(e.target.value);
    }
    const handelEmail = (e) => {
        setEmail(e.target.value);
    }
    const handelMessage = (e) => {
        setMessage(e.target.value);
    }

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        setSuccess('');

        // SILENT BACKGROUND SENDING USING WEB3FORMS
        // You MUST replace "YOUR_ACCESS_KEY_HERE" with your actual Web3Forms key!
        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                access_key: "YOUR_ACCESS_KEY_HERE", // <-- PUT YOUR KEY HERE
                name: name,
                email: email,
                message: message,
                subject: "New Contact from Portfolio",
            }),
        })
        .then((res) => res.json())
        .then((res) => {
            if (res.success) {
                setSuccess('Message Sent Successfully!');
                setName('');
                setEmail('');
                setMessage('');
            } else {
                setSuccess('Failed to send message.');
            }
            setIsSending(false);
        })
        .catch((err) => {
            console.log(err);
            setSuccess('Failed to send message.');
            setIsSending(false);
        });
    };

  return (
    <div>
        <p className='text-cyan'>{success}</p>
        <form className="flex flex-col gap-4 text-white" ref={form} onSubmit={sendEmail}>
            <input name="from_name" type="text" placeholder="Your Name" required  className="h-12 rounded-lg bg-lightBrown px-2"
            value={name}
            onChange={handelName}
            />
            <input name="from_email" type="email" placeholder="Your Email" required className="h-12 rounded-lg bg-lightBrown px-2"
            value={email}
            onChange={handelEmail}
            />
            <textarea name="message" type ="text" placeholder="Message" rows="9" cols="50" required className=" rounded-lg bg-lightBrown p-2"
            value={message}
            onChange={handelMessage}
            />
            <button type="submit" disabled={isSending} className="w-full rounded-lg border border-cyan text-white h-12 font-bold text-xl hover:bg-darkCyan bg-cyan transition-all duration-500 disabled:bg-gray-500 disabled:border-gray-500 disabled:cursor-not-allowed">
                {isSending ? 'Sending...' : 'Send'}
            </button>
        </form>
    </div>
  )
}

export default ContactForm
