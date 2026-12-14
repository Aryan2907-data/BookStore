// Central icon file. Uses lucide-react (already in package.json).
// `pick()` tolerates renamed icons between lucide versions so a missing name can never crash the app.
import React from 'react'
import * as Lucide from 'lucide-react'

const Fallback = ({ size = 24, className = '' }) => (
  <span
    className={className}
    style={{ display: 'inline-block', width: size, height: size }}
    aria-hidden="true"
  />
)

const pick = (...names) => {
  for (const n of names) if (Lucide[n]) return Lucide[n]
  return Fallback
}

export const ShoppingCart = pick('ShoppingCart')
export const Heart = pick('Heart')
export const User = pick('User', 'CircleUser')
export const UserRound = pick('UserRound', 'User')
export const Search = pick('Search')
export const Menu = pick('Menu')
export const X = pick('X')
export const BookOpen = pick('BookOpen')
export const BookMarked = pick('BookMarked', 'BookOpen')
export const Trash2 = pick('Trash2', 'Trash')
export const Pencil = pick('Pencil', 'SquarePen')
export const Plus = pick('Plus')
export const Minus = pick('Minus')
export const Star = pick('Star')
export const ArrowRight = pick('ArrowRight')
export const ArrowLeft = pick('ArrowLeft')
export const LogOut = pick('LogOut')
export const LogIn = pick('LogIn')
export const Library = pick('Library', 'LibraryBig', 'BookOpen')
export const LibraryBig = pick('LibraryBig', 'Library', 'BookOpen')
export const Package = pick('Package')
export const Tag = pick('Tag')
export const Download = pick('Download')
export const Upload = pick('Upload')
export const Check = pick('Check')
export const CircleCheck = pick('CircleCheck', 'CheckCircle', 'Check')
export const CircleAlert = pick('CircleAlert', 'AlertCircle', 'Info')
export const Info = pick('Info')
export const Eye = pick('Eye')
export const EyeOff = pick('EyeOff')
export const Store = pick('Store')
export const Truck = pick('Truck')
export const ShieldCheck = pick('ShieldCheck')
export const Mail = pick('Mail')
export const Phone = pick('Phone')
export const MapPin = pick('MapPin')
export const ChevronDown = pick('ChevronDown')
export const ChevronRight = pick('ChevronRight')
export const SlidersHorizontal = pick('SlidersHorizontal', 'Settings2')
export const ImageIcon = pick('Image', 'ImageIcon')
export const House = pick('House', 'Home')
export const Sparkles = pick('Sparkles')
export const Code = pick('Code', 'CodeXml')
export const Cpu = pick('Cpu')
export const GraduationCap = pick('GraduationCap')
export const FlaskConical = pick('FlaskConical')
export const Flame = pick('Flame')
export const BriefcaseBusiness = pick('BriefcaseBusiness', 'Briefcase')
export const Receipt = pick('Receipt')
export const Lock = pick('Lock')
export const IdCard = pick('IdCard', 'User')
export const Smartphone = pick('Smartphone', 'Tablet')
export const Type = pick('Type', 'ALargeSmall')

// Map category names -> icons (used by Categories page and Home)
const byName = { LibraryBig, Sparkles, Code, Cpu, BriefcaseBusiness, GraduationCap, FlaskConical, UserRound, Heart, Flame }
export const iconByName = (name) => byName[name] || BookOpen
