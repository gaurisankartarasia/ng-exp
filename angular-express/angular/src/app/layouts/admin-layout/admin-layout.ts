import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';


@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet,RouterLink ],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout implements OnInit {
  ngOnInit(): void {
     const sidebarToggle = document.body.querySelector('#sidebarToggle');
     if (sidebarToggle) {
       sidebarToggle.addEventListener('click', event => {
         event.preventDefault();
         document.body.classList.toggle('sb-sidenav-toggled');
       });
     }
   }
}
