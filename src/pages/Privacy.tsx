import { Shield } from "lucide-react"
import Legal from "../components/Legal"
import { privacy } from "../data/legal"
export default function Privacy() {
  return <Legal current="/privacy" title="Privacy Policy" badge="Privacy" Icon={Shield} intro="Your privacy is important to us. Learn how we collect, use, and protect your information." doc={privacy} />
}