import { Routes } from '@angular/router';
import { PaginaAlunosComponent } from './features/students/pages/students-page/students-page.component';

export const routes: Routes = [
	{
		path: '',
		component: PaginaAlunosComponent
	},
	{
		path: '**',
		redirectTo: ''
	}
];
