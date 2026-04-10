import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-skill',
  imports: [MatCardModule, MatDividerModule],
  templateUrl: './skill.html',
  styleUrl: './skill.css',
})
export class Skill {}
