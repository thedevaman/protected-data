import React, { useState } from "react";
import '@ant-design/v5-patch-for-react-19';
import { Eye, View } from "lucide-react";
import { Button, Form, Input, message, Modal } from "antd";
import Password from "antd/es/input/Password";
import { useContact } from "./zustand/useContact";
import { nanoid } from "nanoid";
import { useForm } from "antd/es/form/Form";


const App = () =>{
  const [PasswordModal,setPasswordModal] = useState(false)
  const [open,setOpen] = useState(false)
  const {contacts, setContact} = useContact()
  const [form] = useForm()
  const [passwordForm] = useForm()
  const [selected,setSelected] =useState(null)

const unlockContact = (value) =>{
  if(selected.password == btoa(value.password))
  {
   const mobileField = document.getElementById(selected.id)
   mobileField.innerHTML = atob(selected.mobile)
   setPasswordModal(false)
   message.success('Contact Unlocked')
   passwordForm.resetFields()
  }else{
    message.error('Incorrect Pasword')
  }
  

}

const addContact = (value) =>{
  value.password = btoa(value.password)
  value.mobile = btoa(value.mobile)
  value.id = nanoid()
  setContact(value)
  handelClose()
}

const handelClose = ()=>{
  setOpen(false)
  form.resetFields()
}

const showPasswordModal = (value)=>{
  setSelected(value)
  setPasswordModal(true)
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
            {
              contacts.map((item,index)=>(
              <tr className="text-gray" key={index}>
            <td className="py-3 pl-4">{index+1}</td>
            <td>{item.name}</td>
            <td id={item.id}>{item.mobile}</td>
            <td>
              <div>
               <Eye className="hover:scale-120 duration-300" onClick={()=>showPasswordModal(item)}/>
              </div>
            </td>
          </tr>))
            }
         
          </tbody>
       </table>
       <Modal  open={PasswordModal} footer={null} title="Unlock Contact" onCancel={()=>(setPasswordModal(false))}>
        <Form form = {passwordForm} layout="vertical" onFinish={unlockContact}>
          <Form.Item label="Enter Contact Password" name="password" rules={[{required:true}]}>
           <Input.Password size="large" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" size="large" htmlType="submit">Unlock</Button>
          </Form.Item>
        </Form>
       </Modal>
       <Modal  open={open} footer={null} title="Add Contact" onCancel={handelClose}>
        <Form form={form} layout="vertical" onFinish={addContact}>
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