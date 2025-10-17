import { MappedDataRow } from '../../../utils/mappeddata';
import MdxModel from '../mdx/model';
import MdxModelInstance from '../mdx/modelinstance';
import War3MapViewerMap from './map';
import randomStandSequence from './standsequence';

export enum WidgetState {
  IDLE,
  WALK,
}

/**
 * A widget.
 */
export class Widget {
  instance: MdxModelInstance;
  state = WidgetState.IDLE;
  row: MappedDataRow | undefined;

  constructor(map: War3MapViewerMap, model: MdxModel, row: MappedDataRow | undefined) {
    this.instance = model.addInstance();
    this.row = row;

    this.instance.setScene(map.worldScene);
  }

  update(): void {
    const instance = this.instance;

    if (!instance.sequenceEnded && instance.sequence !== -1) {
      return;
    }

    if (this.state === WidgetState.IDLE) {
      const animProps = this.row?.string('animprops');
      randomStandSequence(instance, animProps);
    }
  }
}
