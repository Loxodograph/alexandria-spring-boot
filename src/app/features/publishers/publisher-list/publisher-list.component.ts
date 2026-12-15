import { Component, OnInit } from '@angular/core';
import { PublisherService } from '../../../core/services/publisher.service';
import { Publisher } from '../../../core/models/publisher.model';
import { PublisherFormComponent } from '../publisher-form/publisher-form.component';

@Component({
  selector: 'app-publisher-list',
  standalone: true,
  imports: [PublisherFormComponent],
  templateUrl: './publisher-list.component.html',
  styleUrl: './publisher-list.component.css'
})
export class PublisherListComponent implements OnInit {
  publishers: Publisher[] = [];

  constructor(private publisherService: PublisherService) {}

  ngOnInit(): void {
    this.loadPublishers();
  }

  loadPublishers(): void {
    this.publisherService.getAll().subscribe(publishers => (this.publishers = publishers));
  }

  onAddPublisher(publisher: Publisher): void {
    this.publisherService.create(publisher).subscribe(() => this.loadPublishers());
  }

  onDeletePublisher(id: number | undefined): void {
    if (id == null) {
      return;
    }
    this.publisherService.delete(id).subscribe(() => this.loadPublishers());
  }
}
