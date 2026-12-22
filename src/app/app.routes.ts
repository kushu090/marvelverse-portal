import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';

import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PhaseExplorerComponent } from './components/phase-explorer/phase-explorer.component';
import { MovieDetailsComponent } from './components/movie-details/movie-details.component';
import { CharactersComponent } from './components/characters/characters.component';
import { TimelineComponent } from './components/timeline/timeline.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { WatchlistComponent } from './components/watchlist/watchlist.component';
import { TriviaComponent } from './components/trivia/trivia.component';
import { CharacterDetailsComponent } from './components/character-details/character-details.component';
import { AdvancedSearchComponent } from './components/advanced-search/advanced-search.component';
import { InfinityStonesComponent }
  from './components/infinity-stones/infinity-stones.component';

  import { MarvelTriviaArenaComponent }
  from './components/marvel-trivia-arena/marvel-trivia-arena.component';

  import { McuChronologyComponent }
  from './components/mcu-chronology/mcu-chronology.component';
  import { PdfQaComponent } from './components/pdf-qa/pdf-qa.component';

import { authGuard } from './Guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'forgot-password',
    component: ForgotPasswordComponent
  },

  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'phases', component: PhaseExplorerComponent },
      { path: 'movie/:id', component: MovieDetailsComponent },
      { path: 'characters', component: CharactersComponent },
      { path: 'timeline', component: TimelineComponent },
      { path: 'favorites', component: FavoritesComponent },
      { path: 'watchlist', component: WatchlistComponent },
      { path: 'trivia', component: TriviaComponent },
      {
  path: 'marvel-trivia-arena',
  component: MarvelTriviaArenaComponent
},
      {
  path: 'characters/:id',
  component: CharacterDetailsComponent
},
{
  path: 'advanced-search',
  component: AdvancedSearchComponent
},
{
  path: 'infinity-stones',
  component: InfinityStonesComponent
},
{
  path: 'mcu-chronology',
  component: McuChronologyComponent
}
    ]
  },
 {
    path: 'pdf-qa',
    component: PdfQaComponent
  },
  {
    path: '**',
    redirectTo: 'login'
  }

];