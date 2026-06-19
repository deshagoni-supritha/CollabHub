import { Component } from '@angular/core';
import { UploadService } from '../../services/upload';

@Component({
  selector: 'app-upload',
  imports: [],
  templateUrl: './upload.html',
  styleUrl: './upload.css'
})
export class Upload {

  selectedFile!: File;

  constructor(
    private uploadService: UploadService
  ) {}

  onFileSelected(event: any) {

    this.selectedFile =
      event.target.files[0];

  }

  upload() {

    const formData = new FormData();

    formData.append(
      'file',
      this.selectedFile
    );

    this.uploadService
      .uploadFile(formData)
      .subscribe(() => {

        alert('File Uploaded');

      });

  }

}