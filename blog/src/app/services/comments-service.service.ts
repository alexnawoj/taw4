import { Injectable } from '@angular/core';

const comments = [
  {
    "postId": '64549b5362f53f833c89f6ab',
    "author": "me",
    "date": "24/12/2026",
    "content": "lorem ipsum"
  },
  {
    "postId": '64549b6062f53f833c89f6ac',
    "author": "me",
    "date": "24/12/2026",
    "content": "lorem ipsum2"
  },
  {
    "postId": '64549b5362f53f833c89f6ab',
    "author": "me",
    "date": "24/12/2026",
    "content": "lorem ipsum3"
  },
]

@Injectable({
  providedIn: 'root'
})

export class CommentService {
  constructor() {}

  public getAll() {
    return comments;
  }
}
