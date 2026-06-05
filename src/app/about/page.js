import Link from 'next/link'   

export default function About() {
  return (
    <div>
         <center><Link href="/home">Home</Link> | <Link href="/about">About</Link> | <Link href="/service">Service</Link> | <Link href="/contact">Contact</Link></center>
     <hr></hr>
        <center>about page </center></div>
  );
}
