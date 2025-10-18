export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Hello!
            </h1>
            <p className="text-2xl text-gray-600">
              Welcome to your new Next.js application
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-blue-50 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Fast</h3>
                <p className="text-gray-600 text-sm">Built with Next.js for optimal performance</p>
              </div>
              
              <div className="p-6 bg-purple-50 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">💎</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Modern</h3>
                <p className="text-gray-600 text-sm">Using the latest web technologies</p>
              </div>
              
              <div className="p-6 bg-pink-50 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Beautiful</h3>
                <p className="text-gray-600 text-sm">Styled with Tailwind CSS</p>
              </div>
            </div>
            
            <div className="pt-4">
              <p className="text-gray-500 text-sm">
                Ready to start building something amazing?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
