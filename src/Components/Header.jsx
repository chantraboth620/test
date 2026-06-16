import React from 'react'
function Header( {username, gmail} ) {
  return (
    <div>
       <header className='flex h-[80px] justify-between items-center bg-gray-200 px-15 ' > 
        <div className=' text-2xl font-bold'>logo</div>
        <nav className='flex gap-10 list-none'>
          <li>Home</li>
          <li>Serve</li>
          <li>Shop</li>
          <li>pricing</li>
          <li>About</li>
        </nav>
        {/* <div className=' flex gap-5'>
          <div className='bg-amber-200 px-5 py-1 rounded-lg'>Login</div>
          <div className='bg-green-200 px-5 py-1 rounded-lg'>Register</div>
        </div> */}
        <div>
          <h2>{username}</h2>
          <p>{gmail}</p>
        </div>
        <div className='w-[50px] h-[50px] rounded-full overflow-hidden'>
          <img src="https://i.pinimg.com/736x/67/81/be/6781be8e47d31ae39f54ec7420d3d679.jpg" alt="" />
        </div>
      </header>
    </div>
  )
}

export default Header
