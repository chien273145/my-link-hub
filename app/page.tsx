import { ProfileCard } from '../components/ProfileCard'
import { SocialLink } from '../components/SocialLink'
import { profile } from '../lib/profile'

export default function Page() {
  const links = profile.links

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-purple-900 via-purple-700 to-blue-800">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-float">
            Xin chào! 👋
          </h1>
          <p className="text-xl text-white/80 mb-2">
            Tôi là <span className="font-semibold text-white">{profile.name}</span>
          </p>
          <p className="text-lg text-white/60 mb-8">
            {profile.description}
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-8 w-full">
          <ProfileCard 
            name={profile.name} 
            description={profile.description} 
            avatar={profile.avatar} 
          />
          
          <div className="flex flex-col w-full space-y-4 mt-8">
            <h2 className="text-2xl font-semibold text-white text-center mb-4">
              Kết nối với tôi 🔗
            </h2>
            {links.map((link) => (
              <SocialLink 
                key={link.label} 
                href={link.href} 
                label={link.label} 
                icon={link.icon} 
              />
            ))}
          </div>
        </div>
        
        <footer className="mt-16 text-center text-white/60 text-sm">
          <p>© 2024 {profile.name}. Made with ❤️ bằng Next.js 14 & Tailwind CSS</p>
        </footer>
      </div>
    </main>
  )
}
