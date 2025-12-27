import React from 'react'
import { useRef } from 'react'
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setpasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setpasswordArray(JSON.parse(passwords))
    }
  }, [])

  const copyText = (text) => {
   toast('🦄Copied to clipboard!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: "Bounce"
});
    navigator.clipboard.writeText(text);

  }

  const showpassword = () => {
    passwordRef.current.type = "text";
    console.log(ref.current.src);
    if (ref.current.src.includes("icons/EyeCross.png")) {
      ref.current.src = "icons/eye.png"
      return;
    }
    else {
      ref.current.src = "icons/EyeCross.png"
    }
  }

  const savePassword = () => {
   if(form.site.length >3 && form.username.length>3 && form.password.length>3){
    setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]));
    setform({ site: "", username: "", password: "" })
    console.log(passwordArray);
       toast('🦄Saved to clipboard!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: "Bounce"
});

  }
  else{
toast.error('⚠️ Please fill all fields with valid data!');

  }
  }
  const deletePassword = (id) => {
console.log("delete",id);
if(!window.confirm("Are you sure you want to delete this password?")){
  return;
}
 setpasswordArray([...passwordArray.filter((item) => item.id !== id)])
    localStorage.setItem("passwords", JSON.stringify([...passwordArray.filter((item) => item.id !== id)]));
   toast('🦄Deleted to clipboard!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: "Bounce"
});
  }

    const editPassword = (id) => {
console.log("edit",id);
setform(passwordArray.find((item) => item.id === id));
 setpasswordArray([...passwordArray.filter((item) => item.id !== id)])
   localStorage.setItem("passwords", JSON.stringify([...passwordArray.filter((item) => item.id !== id)]));

  }

  const handleChanged = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>
      <div className="px-2 md:px-0 mycontainer min-h-[86.2vh]">
        <h1 className='text-4xl text font-bold text-center'  >
          <span className='text-green-500'> &lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span></h1>
        <p className='text-green-700 text-lg text-center' >Your own Password Manager</p>
        <div className=" flex flex-col p-4 text-black gap-6 items-center" >
          <input value={form.site} onChange={handleChanged} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-3.5 py-1' type="text" name='site' />
          <div className="flex flex-col md:px-5 md:flex-row w-full gap-6">

            <input value={form.username} onChange={handleChanged} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-3.5 py-1' type="text" name='username' />
            <div className="relative">

              <input ref={passwordRef} value={form.password} onChange={handleChanged} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-3.5 py-1' type="password" name='password' id='password' />
              <span className='absolute right-0 top-[1px] cursor-pointer' onClick={showpassword}>
                <img ref={ref} className='p-1.5 black' width={30} src="icons/eye.png" alt="" />
              </span>
            </div>

          </div>

          <button onClick={savePassword} className='flex justify-center gap-2 items-center bg-green-500 rounded-full px-6 py-2 w-fit hover:bg-green-400 border-2 border-green-900'>
            <lord-icon
              src="https://cdn.lordicon.com/gzqofmcx.json"
              trigger="hover">
            </lord-icon>
            Save Password</button>
        </div>
        <div className="password">
          <h2 className='font-bold text-2xl py-3'>Your Psswords</h2>
          {passwordArray.length === 0 && <div>No passwords saved yet.</div>}

          {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden">
            <thead className=' bg-green-800 text-white '>
              <tr>
                <th className='py-2 '>Site</th>
                <th className='py-2 '>Username</th>
                <th className='py-2 '>Password</th>
                <th className='py-2 '>Action</th>
              </tr>
            </thead>
            <tbody className='bg-green-100'>
              {passwordArray.map((item, index) => {
                return <tr key={index}>
                  <td className='  py-2 border border-white'>
                    <div className="flex justify-center items-center ">
                      <a href={item.site} target='_blank'>{item.site}</a>
                      <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.site) }}>
                        <img className='w-6 ' src="icons/copy.gif" alt="" />
                      </div>
                    </div>
                  </td>
                  <td className=' text-center  py-2 border border-white'>
                    <div className="flex justify-center items-center ">
                      <span>{item.username}</span>
                      <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.username) }}>

                        <img className='w-6 ' src="icons/copy.gif" alt="" />
                      </div>
                    </div>
                  </td>
                  <td className=' text-center  py-2 border border-white'>
                    <div className="flex justify-center items-center ">
                      <span>{item.password}</span>
                      <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.password) }}>
                        <img className='w-6 ' src="icons/copy.gif" alt="" />
                      </div>
                    </div>
                  </td>
                   <td className=' text-center  py-2 border border-white'>
                    <div className='flex justify-center items-center gap-2 ' >
                      <span className=' cursor-pointer mx-2' onClick={()=>{editPassword(item.id)}}>

                  <img className='w-7 ' src="icons/edit.gif" alt="" />
                   </span>
                   <span  className='cursor-pointer mx-2' onClick={() => {deletePassword(item.id)}}>
                   <lord-icon
    src="https://cdn.lordicon.com/xyfswyxf.json"
    trigger="hover"
    delay="1500"
    state="in-trash-empty"
    style={{width:"25px",height:"25px"}}>
</lord-icon>

                     
</span>
                    </div>
                    
                  </td>
                </tr>
              })}

            </tbody>
          </table>}
        </div>
      </div >

    </>
  )
}

export default Manager
