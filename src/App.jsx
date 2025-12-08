import React, { useState } from "react";
import '@ant-design/v5-patch-for-react-19';
import { Eye, View } from "lucide-react";
import { Button, Form, Input, Modal } from "antd";
import Password from "antd/es/input/Password";
import { useContact } from "./zustand/useContact";
import { nanoid } from "nanoid";


const App = () =>{
  const [PasswordModal,setPasswordModal] = useState(false)
  const [open,setOpen] = useState(false)
  const {contacts, setContact} = useContact()

const unlockContact = (value) =>{
  console.log(value)
}

const addContact = (value) =>{
  value.password = btoa(value.password)
  value.mobile = btoa(value.mobile)
  value.id = nanoid()
  setContact(value)
}

const handelClose = ()=>{
  
}

  return(

    <div className="animate__animated animate__fadeIn bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 min-h-screen py-12">
      <div className="w-9/12 mx-auto p-12 bg-white rounded-xl">
      <div  className="flex justify-between items-center">
       <h1 className="text-4xl font-bold text-center">Private Contact</h1>
       <Button type="primary" onClick={()=>setOpen(true)}>Add Contact</Button>
       </div>
       <table className="w-full mt-8">
        <thead>
          <tr className="bg-rose-500 text-white text-left">
            <th className="py-3 pl-4">SN</th>
            <th>Person</th>
            <th>Mobile</th>
            <th>Actions</th>
          </tr>
          </thead>
          <tbody>
          <tr className="text-gray">
            <td className="py-3 pl-4">1</td>
            <td>Aman</td>
            <td>********</td>
            <td>
              <div>
               <Eye className="hover:scale-120 duration-300" onClick={()=>setPasswordModal(true)}/>
              </div>
            </td>
          </tr>
          </tbody>
       </table>
       <Modal open={PasswordModal} footer={null} title="Unlock Contact" onCancel={()=>(setPasswordModal(false))}>
        <Form layout="vertical" onFinish={unlockContact}>
          <Form.Item label="Enter Contact Password" name="password" rules={[{required:true}]}>
           <Input.Password size="large" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" size="large" htmlType="submit">Unlock</Button>
          </Form.Item>
        </Form>
       </Modal>
       <Modal open={open} footer={null} title="Add Contact" onCancel={()=>(setOpen(false))}>
        <Form layout="vertical" onFinish={addContact}>
          <Form.Item label="Enter Person Name" name="name" rules={[{required:true}]}>
           <Input size="large" />
          </Form.Item>
          <Form.Item label="Enter Contact Number" name="mobile" rules={[{required:true}]}>
           <Input size="large" />
          </Form.Item>
          <Form.Item label="Enter Contact Password" name="password" rules={[{required:true}]}>
           <Input.Password size="large" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" size="large" htmlType="submit" danger="true">Save</Button>
          </Form.Item>
        </Form>
       </Modal>
      </div>
    </div>

  )
}

export default App