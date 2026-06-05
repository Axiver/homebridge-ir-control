import type { CharacteristicValue, PlatformAccessory, Service } from 'homebridge';

import type { ExampleHomebridgePlatform } from './platform.js';

/**
 * Platform Accessory
 * An instance of this class is created for each accessory your platform registers
 * Each accessory may expose multiple services of different service types.
 */
export class ExamplePlatformAccessory {
  private service: Service;

  /**
   * These are just used to create a working example
   * You should implement your own code to track the state of your accessory
   */
  private states = {
    on: false,
    coolingThresholdTemperature: 22, // In Celcius
    heaterCoolerState: 0, // 0 = INACTIVE, 1 = IDLE, 2 = HEATING, 3 = COOLING
  };

  constructor(
    private readonly platform: ExampleHomebridgePlatform,
    private readonly accessory: PlatformAccessory,
  ) {
    // set accessory information
    this.accessory
      .getService(this.platform.Service.AccessoryInformation)!
      .setCharacteristic(this.platform.Characteristic.Manufacturer, 'Homebridge-Ultimate-CMD')
      .setCharacteristic(this.platform.Characteristic.Model, 'HeaterCooler')
      .setCharacteristic(this.platform.Characteristic.SerialNumber, 'Default-Serial');

    // get the HeaterCooler service if it exists, otherwise create a new HeaterCooler service
    // you can create multiple services for each accessory

    if (accessory.context.device.CustomService) {
      // This is only required when using Custom Services and Characteristics not support by HomeKit
      this.service =
        this.accessory.getService(this.platform.CustomServices[accessory.context.device.CustomService]) ||
        this.accessory.addService(this.platform.CustomServices[accessory.context.device.CustomService]);
    } else {
      this.service = this.accessory.getService(this.platform.Service.HeaterCooler) || this.accessory.addService(this.platform.Service.HeaterCooler);
    }

    // set the service name, this is what is displayed as the default name on the Home app
    // in this example we are using the name we stored in the `accessory.context` in the `discoverDevices` method.
    this.service.setCharacteristic(this.platform.Characteristic.Name, accessory.context.device.exampleDisplayName);

    // -- Bind Characteristics -- //
    // Active Characteristic
    this.service.getCharacteristic(this.platform.Characteristic.Active).onSet(this.setActive.bind(this)).onGet(this.getActive.bind(this));

    // Cooling Threshold Temperature Characteristic
    this.service
      .getCharacteristic(this.platform.Characteristic.CoolingThresholdTemperature)
      .onSet(this.setCoolingThresholdTemperature.bind(this))
      .onGet(this.getCoolingThresholdTemperature.bind(this));

    this.service.getCharacteristic(this.platform.Characteristic.CurrentTemperature).onGet(this.getCoolingThresholdTemperature.bind(this));

    // Heater cooler state Characteristic
    this.service
      .getCharacteristic(this.platform.Characteristic.TargetHeaterCoolerState)
      .onSet(this.setTargetHeaterCoolerState.bind(this))
      .onGet(this.getTargetHeaterCoolerState.bind(this));

    this.service.getCharacteristic(this.platform.Characteristic.CurrentHeaterCoolerState).onGet(this.getTargetHeaterCoolerState.bind(this));
  }

  /**
   * Sets the "Active" state of the accessory
   * Called when the user changes the state of the accessory in Homekit
   */
  async setActive(value: CharacteristicValue) {
    // implement your own code to turn your device on/off
    this.states.on = value as boolean;

    this.platform.log.debug('Set Characteristic Active ->', value);
  }

  /**
   * Handle the "GET" requests from HomeKit
   * These are sent when HomeKit wants to know the current state of the accessory
   */
  async getActive(): Promise<CharacteristicValue> {
    // implement your own code to check if the device is on
    const isOn = this.states.on;

    this.platform.log.debug('Get Characteristic Active ->', isOn);

    return isOn;
  }

  /**
   * Get / Set the cooling threshold temperature
   */
  async setCoolingThresholdTemperature(value: CharacteristicValue) {
    // Update the cooling threshold temperature of the AC unit
    // Execute some command

    // Update the current state of the accessory
    this.states.coolingThresholdTemperature = value as number;

    this.platform.log.debug('Set Characteristic CoolingThresholdTemperature -> ', value);
  }

  async getCoolingThresholdTemperature(): Promise<CharacteristicValue> {
    // implement your own code to check the cooling threshold temperature of the AC unit
    const coolingThresholdTemperature = this.states.coolingThresholdTemperature;

    this.platform.log.debug('Get Characteristic CoolingThresholdTemperature ->', coolingThresholdTemperature);

    return coolingThresholdTemperature;
  }

  /**
   * Get / Set the target heater cooler state
   */
  async setTargetHeaterCoolerState(value: CharacteristicValue) {
    // Update the target heater cooler state of the AC unit
    // Execute some command

    // Update the current state of the accessory
    this.states.heaterCoolerState = value as number;

    this.platform.log.debug('Set Characteristic TargetHeaterCoolerState -> ', value);
  }

  async getTargetHeaterCoolerState(): Promise<CharacteristicValue> {
    // implement your own code to check the target heater cooler state of the AC unit
    const heaterCoolerState = this.states.heaterCoolerState;

    this.platform.log.debug('Get Characteristic TargetHeaterCoolerState ->', heaterCoolerState);

    return heaterCoolerState;
  }
}
