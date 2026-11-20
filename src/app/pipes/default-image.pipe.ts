import { Pipe, PipeTransform } from '@angular/core';


@Pipe({ name: 'defaultImage' })
export class DefaultImagePipe implements PipeTransform {
  transform(path: string | null | undefined, fallback = 'cv.svg'): string {
    return path?.trim() ? path : fallback;
  }
}
