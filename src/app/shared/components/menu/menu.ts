import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenuProfile } from 'app/interfaces/menu-profile.interface';
import { MenuProfileService } from 'app/services/menu-profile/menu-profile';
import { MaterialModule } from 'app/shared/material.module';

@Component({
  selector: 'app-menu',
  imports: [CommonModule, MaterialModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu {
  menuItems: MenuProfile[] = [];

  constructor(private menuProfileService: MenuProfileService) { }

  ngOnInit(): void {
    const profileId = sessionStorage.getItem("profileId");

    if (profileId) {
      this.menuProfileService.getMenu(profileId).subscribe(menuItens => {
        menuItens.forEach(item => this.menuItems.push(item));
      });
    }
  }
}
