import React from "react";
import '@ant-design/v5-patch-for-react-19';
import { Eye, View } from "lucide-react";
import { Button, Form, Input, Modal } from "antd";
import Password from "antd/es/input/Password";


const App = () =>{

const unlockContact = (value) =>{
  console.log(value)
}

  return(

    <div className="animate__animated animate__fadeIn bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 min-h-screen py-12">
      <div className="w-9/12 mx-auto p-12 bg-white rounded-xl">
       <h1 className="text-4xl font-bold text-center">Private Contact</h1>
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
               <Eye className="hover:scale-120 duration-300"/>
              </div>
            </td>
          </tr>
          </tbody>
       </table>
       <Modal open footer={null} title="Unlock Contact">
        <Form layout="vertical" onFinish={unlockContact}>
          <Form.Item label="Enter Contact Password" name={Password} rules={[{required:true}]}>
           <Input.Password size="large" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" size="large" htmlType="submit">Unlock</Button>
          </Form.Item>
        </Form>
       </Modal>
      </div>
    </div>

  )
}

export default App