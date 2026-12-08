import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { HomeComponent } from './components/home/home.component';
import { BlogListComponent } from './components/blog-list/blog-list.component';
import { ArticleComponent } from './components/article/article.component';
import { BlogPreviewComponent } from './components/blog-preview/blog-preview.component';
import { CreatorComponent } from './components/creator/creator.component';
import { TranslatePipe } from './shared/translate.pipe';
import { LocalDatePipe } from './shared/date.pipe';
import { RichPipe } from './shared/rich.pipe';
import { RevealDirective } from './shared/reveal.directive';
import { CountUpDirective } from './shared/count-up.directive';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent,
    HomeComponent,
    BlogListComponent,
    ArticleComponent,
    BlogPreviewComponent,
    CreatorComponent,
    TranslatePipe,
    LocalDatePipe,
    RichPipe,
    RevealDirective,
    CountUpDirective
  ],
  imports: [BrowserModule, AppRoutingModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
