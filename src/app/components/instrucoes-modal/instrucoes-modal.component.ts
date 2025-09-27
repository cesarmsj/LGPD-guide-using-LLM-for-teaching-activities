import { Component, AfterViewInit, ViewChild, TemplateRef, Renderer2 } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-instrucoes-modal',
  templateUrl: './instrucoes-modal.component.html',
  styleUrls: ['./instrucoes-modal.component.css']
})
export class InstrucoesModalComponent implements AfterViewInit {
  @ViewChild('instrucoesModal') instrucoesModal!: TemplateRef<any>;

  constructor(private modalService: NgbModal, private renderer: Renderer2) { }

  ngAfterViewInit(): void {
    this.openModal();
  }

  openModal(): void {
    const modalRef = this.modalService.open(this.instrucoesModal, { centered: true });
    this.renderer.addClass(document.body, 'modal-open');

    modalRef.result.finally(() => {
      this.renderer.removeClass(document.body, 'modal-open');
    });
  }
}
