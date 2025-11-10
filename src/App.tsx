function App() {
  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-4xl mb-8 text-center">
        <h1 className="text-4xl font-bold text-pink-800">粉色主题页面</h1>
        <p className="mt-2 text-pink-600">这是一个美丽的粉色背景页面</p>
      </header>
      
      <main className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div 
              key={item}
              className="bg-pink-50 rounded-lg p-6 border border-pink-200 hover:bg-pink-100 transition-all duration-300 hover:shadow-md"
            >
              <div className="bg-pink-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" />
              <h2 className="text-xl font-semibold text-pink-700 mb-2">功能卡片 {item}</h2>
              <p className="text-pink-600">
                这是一个示例卡片，展示了粉色主题的视觉效果和设计风格。
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <button className="px-6 py-3 bg-pink-500 text-white font-medium rounded-lg hover:bg-pink-600 transition-colors duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            粉色按钮
          </button>
        </div>
      </main>
      
      <footer className="w-full max-w-4xl mt-8 text-center text-pink-600">
        <p>© 2023 粉色主题页面. 保留所有权利.</p>
      </footer>
    </div>
  );
}

export default App;