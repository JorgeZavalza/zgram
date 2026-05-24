import { Component, OnInit } from '@angular/core';
import { User } from '../../Interfaces/User';
import { Post } from '../../Interfaces/Post';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-feed',
  imports: [],
  templateUrl: './feed.html',
  styleUrl: './feed.css',
})

export class Feed implements OnInit {

  users: any[] = [];

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((data: any) => {
      this.users = data;
    });
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }

  feedContent: Post[] = [
    {
      post_id: 1,
      post_type: 'Status',
      post_date: '20 min ago',
      attachment_title: 'Witch Hat Atelier',
      post_description: 'El día de hoy Benito estaba muy suavecito.',
      user_id: 'JorgeZ115',
      post_comments: ["Benito esta bonito"],
      post_likes: [2, 3, 4],
    },
    {
      post_id: 2,
      post_type: 'Status',
      post_date: '30 min ago',
      attachment_title: 'Witch Hat Atelier',
      post_description: 'El día de hoy Benito estaba muy suavecito.',
      user_id: 'JorgeZ115',
      post_comments: ["Benito esta bonito", "La gorda está muy gorda"],
      post_likes: [2, 3, 4, 5, 6],
    },
    {
      post_id: 3,
      post_type: 'Status',
      post_date: '40 min ago',
      attachment_title: 'Witch Hat Atelier',
      post_description: 'El día de hoy Benito estaba muy suavecito.',
      user_id: 'JorgeZ115',
      post_comments: [],
      post_likes: [2, 3],
    },
    {
      post_id: 4,
      post_type: 'Status',
      post_date: '50 min ago',
      attachment_title: 'Witch Hat Atelier',
      post_description: 'El día de hoy Benito estaba muy suavecito.',
      user_id: 'JorgeZ115',
      post_comments: [],
      post_likes: [2, 3],
    },
    {
      post_id: 5,
      post_type: 'Status',
      post_date: '1 hour ago',
      attachment_title: 'Witch Hat Atelier',
      post_description: 'El día de hoy Benito estaba muy suavecito.',
      user_id: 'JorgeZ115',
      post_comments: [],
      post_likes: [2, 3],
    },
  ]
}
