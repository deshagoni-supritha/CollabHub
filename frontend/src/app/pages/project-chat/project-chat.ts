import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MessageService }
from '../../services/message';

@Component({
  selector: 'app-project-chat',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './project-chat.html',
  styleUrl: './project-chat.css'
})
export class ProjectChat
implements OnInit {

  messages: any[] = [];

  projectId = '';

  messageText = '';

  constructor(
    private route: ActivatedRoute,
    private messageService:
      MessageService
  ) {}

  ngOnInit() {

    this.projectId =
      this.route.snapshot.paramMap.get('id')!;

    this.loadMessages();

  }

  loadMessages() {

    this.messageService
      .getMessages(this.projectId)
      .subscribe((data: any) => {

        this.messages = data;

      });

  }

  sendMessage() {

    if (!this.messageText.trim()) {
      return;
    }

    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    const data = {

      projectId:
        this.projectId,

      senderId:
        user.id,

      text:
        this.messageText

    };

    this.messageService
      .sendMessage(data)
      .subscribe(() => {

        this.messageText = '';

        this.loadMessages();

      });

  }

}