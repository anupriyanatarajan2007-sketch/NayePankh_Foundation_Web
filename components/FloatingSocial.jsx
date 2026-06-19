import "./FloatingSocial.css";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

export default function FloatingSocial() {

  return (

<div className="floating-social">

<a
href="https://www.instagram.com/"
target="_blank"
rel="noreferrer">

<FaInstagram/>

</a>

<a
href="https://www.linkedin.com/"
target="_blank"
rel="noreferrer">

<FaLinkedinIn/>

</a>

<a
href="https://www.facebook.com/"
target="_blank"
rel="noreferrer">

<FaFacebookF/>

</a>

<a
href="https://www.youtube.com/"
target="_blank"
rel="noreferrer">

<FaYoutube/>

</a>

<a
href="https://twitter.com/"
target="_blank"
rel="noreferrer">

<FaTwitter/>

</a>

</div>

  );

}