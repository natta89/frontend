import Link from 'next/link'    

export default function Service() {
  return (
    <div>
        <center><Link href="/home">Home</Link> | <Link href="/about">About</Link> | <Link href="/service">Service</Link> | <Link href="/contact">Contact</Link></center>
        <hr></hr>
        <center>service page </center></div>
  );
}
