import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Input,
} from "@mui/material";

const App = () => {
  const api = "https://to-dos-api.softclub.tj/api/to-dos";
  const urlImage = "https://to-dos-api.softclub.tj/images";
  const [users, setUsers] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [infoModal, setInfoModal] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [idx, setIdx] = useState(null);
  const [infoUser, setInfoUser] = useState(null);
  async function get() {
    try {
      const { data } = await axios.get(api);
      setUsers(data.data);
    } catch (error) {
      console.log(error);
    }
  }
  async function del(id) {
    try {
      await axios.delete(`${api}?id=${id}`);
      get();
    } catch (error) {
      console.log(error);
    }
  }
  async function addUser(e) {
    e.preventDefault();
    let fm = new FormData();
    fm.append("Name", e.target["names"].value);
    fm.append("Description", e.target["descriptions"].value);

    let imgs = e.target["images"].files;
    for (let i = 0; i < imgs.length; i++) {
      fm.append("images", imgs[i]);
    }
    try {
      await axios.post(api, fm);
      get();
      setAddModal(false);
    } catch (error) {
      console.log(error);
    }
  }
  async function delimg(id) {
    try {
      await axios.delete(`${api}/images/${id}`);
      get();
    } catch (error) {
      console.log(error);
    }
  }
  async function editUser(e) {
    e.preventDefault();
    try {
      await axios.put(api, {
        Id: idx,
        Name: editName,
        Description: editDescription,
      });
      get();
      setEditModal(false);
    } catch (error) {
      console.log(error);
    }
  }
  async function addImg(e, id) {
    e.preventDefault();
    let fm = new FormData();
    let files = e.target["imgs"].files;

    for (let i = 0; i < files.length; i++) {
      fm.append("Images", files[i]);
    }

    try {
      await axios.post(`${api}/${id}/images`, fm);
      e.target.reset();
      get();
    } catch (error) {
      console.log(error);
    }
  }
  async function toggleStatus(id) {
    try {
      await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`);
      get();
    } catch (error) {
      console.log(error);
    }
  }
  async function getInfo(id) {
    try {
      const { data } = await axios.get(`${api}/${id}`);
      setInfoUser(data.data);
      setInfoModal(true);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    get();
  }, []);
  return (
    <div>
      <h1 className="font-bold text-3xl text-center my-10">Upcoming Offers</h1>
      <button
        onClick={() => setAddModal(true)}
        className="block m-auto bg-black text-white px-3 py-1 rounded">
        Add New Country
      </button>
      <Dialog open={addModal} onClose={() => setAddModal(false)}>
        <DialogTitle>Add New User</DialogTitle>
        <DialogContent>
          <form onSubmit={addUser}>
            <Input placeholder="Name" name="names" required />
            <Input placeholder="Description" name="descriptions" required />
            <Input type="file" name="images" required multiple />
            <Button type="submit">Add</Button>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={editModal} onClose={() => setEditModal(false)}>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <form onSubmit={editUser}>
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              required
            />
            <Input
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              required
            />
            <Button type="submit">Save</Button>
          </form>
        </DialogContent>
      </Dialog>
      {infoUser && (
        <Dialog open={infoModal} onClose={() => setInfoModal(false)}>
          <DialogTitle>User Info</DialogTitle>
          <DialogContent>
            <p><b>Name:</b> {infoUser.name}</p>
            <p><b>Description:</b> {infoUser.description}</p>
            <p><b>Completed:</b> {infoUser.isComplited ? "Yes" : "No"}</p>
            {infoUser.images?.map((img) => (
              <img
                key={img.id}
                src={`${urlImage}/${img.imageName}`}
                className="w-40 h-40 rounded my-3"
                alt=""
              />
            ))}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setInfoModal(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
      <div className="flex flex-wrap justify-center gap-10 mx-10 mt-10">
        {users.map((e) => (
          <div key={e.id} className="rounded-3xl shadow-2xl p-5">
            <p className="text-2xl font-bold text-center">{e.name}</p>
            {e.images.map((img) => (
              <div key={img.id}>
                <img
                  className="w-100 h-100 rounded-2xl my-2"
                  src={`${urlImage}/${img.imageName}`}
                  alt=""/>
                <button
                  onClick={() => delimg(img.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded">Delete Image</button>
              </div>
            ))}
            <p className="mt-2">{e.description}</p>
            <input
              type="checkbox"
              checked={e.isComplited}
              onChange={() => toggleStatus(e.id)}
            />
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => del(e.id)}
                className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              <button
                onClick={() => {
                  setIdx(e.id);
                  setEditName(e.name);
                  setEditDescription(e.description);
                  setEditModal(true);
                }}
                className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button
                onClick={() => getInfo(e.id)}
                className="bg-blue-500 text-white px-3 py-1 rounded">Info</button>
            </div>
            <form onSubmit={(ev) => addImg(ev, e.id)} className="mt-3">
              <input type="file" name="imgs" multiple />
              <button
                type="submit"
                className="bg-black text-white px-3 py-1 rounded mt-2">Add Image</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;