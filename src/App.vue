<script>
import { RouterView, RouterLink, useRoute } from 'vue-router';
import { createApp } from 'vue';
import axios from 'axios';
import { Modal } from 'bootstrap';
import { nextTick } from 'vue';
export default {
  name:'second',
  data(){
    return {
      Title: '',
      Content: '',
      Category: '',
      Date: '',
      notes:[]
    }
  },
  mounted(){
    this.loaddata();
  },
  methods:{
    async storedata(){ 
      await axios.post("http://localhost:3000/notes", {
        Title: this.Title,
        Content: this.Content,
        Category: this.Category,
        Date: this.Date,
      
      });
      const modalEl = document.getElementById('modalid');
        const modalInstance = new Modal(modalEl);
          modalInstance.show(); 
     await this.loaddata();
    },
    async deletenote(id) {
      try {
    await axios.delete(`http://localhost:3000/notes/${id}`);
    this.notes = this.notes.filter(note => note.id !== id);
  } catch (error) {
    console.error("Error deleting note:", error);
  }
    },
    async loaddata() {
      await axios.get("http://localhost:3000/notes", {
        
      }).
        then(respones => {
          this.notes = respones.data;
        }).
        catch(error => {
          alert("not get data");
      })
    }
  }
}
</script>
<template>
  <div class="d-flex align-content-center justify-content-center">
  <form class="border-black border-1 border m-2 w-50 rounded-3" @submit.prevent="storedata()">
    <div class="m-2">
       <label class="form-label">Title:</label>
       <input type="text" class="form-control border-1 border-primary" v-model="Title"/>
    </div>
    <div class="m-2">
      <label class="form-label">Content:</label>
      <textarea class="form-control border-1 border-primary row-sp" v-model="Content"></textarea>
    </div>
    <div class="m-2">
      <label class="form-label">Category:</label>
      <select class="form-select form-select-sm border-1 border-primary" v-model="Category">
        <option>work</option>
        <option>personal</option>
        <option>ideas</option>
      </select>
    </div>
    <div class="m-2">
      <label class="form-label">Date</label>
      <input type="date" class="form-control border-1 border-primary" v-model="Date"/>
    </div>
    <div class="m-2 d-flex align-items-center justify-content-center">
      <button type="submit" class="btn btn-primary form-control">Submit</button>
    </div>
  </form>
  </div>
    <div v-for="(note,index) in notes" :key="index" class="shadow-lg border-black border-1 d-flex align-items-center flex-column mt-3">
        <button type="button" class="btn btn-primary" @click="deletenote(note.id)">Delete</button>
        <div>{{note.Title}}</div>
        <div>{{ note.Content }}</div>
        <div>{{ note.Category }}</div>
        <div>{{ note.Date }}</div>
    </div>
    <div class="modal fade" tabindex="-1" id="modalid">
       <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5">Modal</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <h1>successfully added</h1>
            </div>
            <div class="modal-footer">
               <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
               <button type="button" class="btn btn-primary">Understood</button>
            </div>
        </div>
       </div>
    </div>

    <div>
    </div>
</template>