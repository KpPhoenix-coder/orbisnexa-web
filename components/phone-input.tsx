'use client';

import {useState} from 'react';
import {getCountries, getCountryCallingCode, isSupportedCountry, type CountryCode} from 'libphonenumber-js/max';
import {ChevronDown, Phone} from 'lucide-react';
import {parseInquiryPhone, phoneLimit} from '@/lib/inquiry';

const defaultCountry = 'IN';
const regionNames = new Intl.DisplayNames(['en'], {type: 'region'});
const countries = getCountries().map(code => ({
  code, name: regionNames.of(code) || code, dial: '+' + getCountryCallingCode(code),
})).sort((a, b) => a.name.localeCompare(b.name, 'en'));

type Props = {
  id: string; ready: boolean; required?: boolean; onValidPaste: () => void;
  'aria-invalid'?: boolean; 'aria-describedby'?: string;
};

export function PhoneInput({ready, onValidPaste, ...props}: Props) {
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(defaultCountry);
  return <div className="contact-phone">
    <div className="contact-dial">
      <span aria-hidden="true">
        <Phone size={16}/>
        <span className="contact-region">{regionNames.of(phoneCountry)}</span>
        <span className="contact-iso">{phoneCountry}</span>
        <b>+{getCountryCallingCode(phoneCountry)}</b>
        <ChevronDown size={16}/>
      </span>
      <select name="phoneCountry" aria-label="Country calling code" value={phoneCountry}
        onChange={event => {
          if (isSupportedCountry(event.target.value)) setPhoneCountry(event.target.value);
        }}>
        {ready ? countries.map(({code, name, dial}) =>
          <option key={code} value={code}>{name} ({dial})</option>
        ) : <option value="IN">India (+91)</option>}
      </select>
    </div>
    <input {...props} name="phone" type="tel" autoComplete="tel-national" inputMode="tel"
      maxLength={phoneLimit} placeholder="Phone number"
      onPaste={event => {
        const input = event.currentTarget;
        if (input.value && (input.selectionStart !== 0 || input.selectionEnd !== input.value.length)) return;
        const number = parseInquiryPhone(event.clipboardData.getData('text'));
        if (!number?.country) return;
        const national = number.formatInternational().replace(/^\+\d+\s*/, '');
        if (parseInquiryPhone(national, number.country)?.number !== number.number) return;
        event.preventDefault();
        setPhoneCountry(number.country);
        input.value = national;
        onValidPaste();
      }}/>
  </div>;
}
