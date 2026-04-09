import { ToastrItem, ToastrType } from './toastr.models.js';
import { ToastrService } from './toastr.service.js';
export declare class ToastrOutletComponent {
    protected readonly service: ToastrService;
    protected trackById(_index: number, toast: ToastrItem): string;
    protected typeLabel(toast: ToastrItem): ToastrType;
}
//# sourceMappingURL=toastr-outlet.component.d.ts.map