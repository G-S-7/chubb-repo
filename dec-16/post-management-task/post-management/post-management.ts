import { Component, inject, signal} from '@angular/core';
import {PostManagementService, Post} from '../post-management-service';
@Component({
  imports: [],
  selector: 'app-post-management',
  styleUrl: './post-management.css',
  templateUrl: './post-management.html',
})
export class PostManagement {
  postService = inject(PostManagementService);
  posts = signal<Post[]>([]);
  message = signal('');
  id = 1;
  invalid_id = 999;
  loadPosts(){
    this.postService.getPosts().subscribe({
      next: data=>{
        this.posts.set(data);
        this.message.set('Posts loaded');
      },
      error: err=>{
        console.log(err);
        this.message.set('Unable to load posts');
      }
    });
  }

  getPost(id: number){
    this.postService.getPostById(id).subscribe({
      next: data=>{
        console.log(data);
        this.message.set('Post found: '+data.title);
      },
      error: err=>{
        console.log(err);
        this.message.set('Post not found');
      }
    });
  }

  addPost(){
    let newPost = {
      userId: 10,
      title: "New Post",
      body: "Some text"
    };
    this.postService.addPost(newPost).subscribe({
      next: data=>{
        console.log('Created:', data);
        this.posts.update(oldPosts=>[...oldPosts.filter(p=>p.id!==data.id), data]);
        this.message.set('Post created successfully');
      },
      error: err=>console.log(err)
    });
  }

  updatePost(post: Post){
    let updatedPost = {
      ...post, title: "Updated Post"
    };
    this.postService.updatePost(post.id, updatedPost).subscribe({
      next: data=>{
        console.log('Updated:', data);
        this.posts.update(oldPosts=>
          oldPosts.map(p=>
            p.id===post.id? data: p));
            this.message.set('Post updated successfully');
      },
      error: err=>console.log(err)
    });
  }

  deletePost(id: number){
    this.postService.deletePost(id).subscribe({
      next: data=>{
        console.log('Deleted:', data);
        this.posts.update(oldPosts=>oldPosts.filter(p=>p.id!==id));
        this.message.set('Postt deleted successfully');
      },
      error: err=> console.log(err)
    })
  }

}
