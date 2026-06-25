import { Component, inject, OnInit, signal } from '@angular/core';
import { Post } from '../../Interfaces/Post';
import { ProfileService } from '../../services/profile';
import { Profile } from '../../Interfaces/Profile';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class ProfilePage {
  profileService = inject(ProfileService);
  profile = signal<Profile | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    const urlUsername = this.route.snapshot.paramMap.get('username');
    if (urlUsername) {
      this.loadProfileData(urlUsername);
    }
  }

  loadProfileData(username: string) {
    this.profileService.getProfile(username).subscribe({
      next: (data: any) => {
          this.profile.set(data);
      },
      error: () => {
        this.router.navigate(['/feed']);
      }
    })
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

  redirect() {
  }
}
