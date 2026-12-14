'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { FORM_ENDPOINT, href } from '@/lib/site';

const TXT = {
  ko: {
    type: '문의 유형',
    types: ['제품 문의', '제품 불만', '채용', '공장 견학', '광고/웹사이트', '기타'],
    choose: '선택하세요',
    name: '이름',
    email: '이메일',
    tel: '연락처',
    telPh: '선택 입력',
    title: '제목',
    body: '내용',
    agreeT: '개인정보 수집·이용 동의',
    terms: '수집 항목: 이름, 이메일, 연락처(선택) / 수집 목적: 문의 접수 및 답변 / 보유 기간: 문의 처리 완료 후 1년. 동의를 거부할 수 있으나, 거부 시 문의 접수가 제한됩니다.',
    agree: '개인정보 수집·이용에 동의합니다',
    cancel: '취소',
    submit: '문의 등록',
    sending: '전송 중…',
    err: {
      type: '문의 유형을 선택해주세요',
      name: '이름을 입력해주세요',
      email: '올바른 이메일 형식이 아니에요',
      title: '제목을 입력해주세요',
      body: '내용을 입력해주세요',
    },
    fail: '전송에 실패했어요. 잠시 후 다시 시도해주세요.',
    doneT: '문의가 접수되었어요',
    doneD: '입력하신 이메일로 영업일 기준 2일 이내에 답변드릴게요.',
    demo: '※ 데모 모드: 폼 엔드포인트가 설정되지 않아 실제로 전송되지 않았어요.',
    home: '홈으로',
    required: '필수',
  },
  en: {
    type: 'Inquiry type',
    types: ['Products', 'Complaint', 'Careers', 'Factory tour', 'Ads / Website', 'Other'],
    choose: 'Select',
    name: 'Name',
    email: 'Email',
    tel: 'Phone',
    telPh: 'Optional',
    title: 'Subject',
    body: 'Message',
    agreeT: 'Consent to collection and use of personal data',
    terms: 'Items: name, email, phone (optional) / Purpose: handling and answering your inquiry / Retention: 1 year after resolution. You may refuse, but we will not be able to accept your inquiry.',
    agree: 'I agree to the collection and use of my personal data',
    cancel: 'Cancel',
    submit: 'Submit',
    sending: 'Sending…',
    err: {
      type: 'Please choose an inquiry type',
      name: 'Please enter your name',
      email: 'Please enter a valid email',
      title: 'Please enter a subject',
      body: 'Please enter a message',
    },
    fail: 'Something went wrong. Please try again later.',
    doneT: 'Your inquiry has been received',
    doneD: 'We will reply to your email within 2 business days.',
    demo: '※ Demo mode: no form endpoint is configured, so nothing was sent.',
    home: 'Home',
    required: 'required',
  },
};

type Field = 'type' | 'name' | 'email' | 'title' | 'body';
const FIELDS: Field[] = ['type', 'name', 'email', 'title', 'body'];

export default function InquiryForm({ lang }: { lang: Lang }) {
  const x = TXT[lang];
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [agree, setAgree] = useState(false);
  const [count, setCount] = useState(0);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'fail'>('idle');

  const validate = (f: Field, v: string) => {
    const bad = !v.trim() || (f === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    return bad ? x.err[f] : '';
  };
  const onBlur = (f: Field) => (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setErrors((p) => ({ ...p, [f]: validate(f, e.target.value) }));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Partial<Record<Field, string>> = {};
    FIELDS.forEach((f) => (next[f] = validate(f, String(fd.get(f) ?? ''))));
    setErrors(next);
    const firstBad = FIELDS.find((f) => next[f]);
    if (firstBad) {
      form.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    if (fd.get('_gotcha')) return; // 스팸 봇
    setState('sending');
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 700));
      }
      setState('done');
      window.scrollTo(0, 0);
    } catch {
      setState('fail');
    }
  };

  if (state === 'done') {
    return (
      <div className="done" role="status">
        <div className="ok" aria-hidden="true">
          ✓
        </div>
        <h2>{x.doneT}</h2>
        <p>{x.doneD}</p>
        <Link className="btn btn-primary" href={href(lang)}>
          {x.home}
        </Link>
        {!FORM_ENDPOINT && <small style={{ color: 'var(--text-muted)' }}>{x.demo}</small>}
      </div>
    );
  }

  const req = (
    <em>
      * <span className="sr">{x.required}</span>
    </em>
  );
  const aria = (f: Field) => ({ 'aria-invalid': !!errors[f], 'aria-describedby': `m-${f}`, required: true, name: f, id: `q-${f}`, onBlur: onBlur(f) });

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate>
      <div className="f">
        <label htmlFor="q-type">
          {x.type} {req}
        </label>
        <div className="ctl">
          <select className="inp" defaultValue="" {...aria('type')}>
            <option value="">{x.choose}</option>
            {x.types.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <span className="msg" id="m-type">
            {errors.type}
          </span>
        </div>
      </div>
      <div className="f">
        <label htmlFor="q-name">
          {x.name} {req}
        </label>
        <div className="ctl">
          <input className="inp" autoComplete="name" {...aria('name')} />
          <span className="msg" id="m-name">
            {errors.name}
          </span>
        </div>
      </div>
      <div className="f">
        <label htmlFor="q-email">
          {x.email} {req}
        </label>
        <div className="ctl">
          <input className="inp" type="email" autoComplete="email" {...aria('email')} />
          <span className="msg" id="m-email">
            {errors.email}
          </span>
        </div>
      </div>
      <div className="f">
        <label htmlFor="q-tel">{x.tel}</label>
        <div className="ctl">
          <input id="q-tel" name="tel" className="inp" type="tel" autoComplete="tel" placeholder={x.telPh} />
        </div>
      </div>
      <div className="f">
        <label htmlFor="q-title">
          {x.title} {req}
        </label>
        <div className="ctl">
          <input className="inp" maxLength={100} {...aria('title')} />
          <span className="msg" id="m-title">
            {errors.title}
          </span>
        </div>
      </div>
      <div className="f">
        <label htmlFor="q-body">
          {x.body} {req}
        </label>
        <div className="ctl">
          <textarea className="inp" maxLength={2000} {...aria('body')} onChange={(e) => setCount(e.target.value.length)} />
          <span className="count" aria-live="polite">
            {count} / 2000
          </span>
          <span className="msg" id="m-body">
            {errors.body}
          </span>
        </div>
      </div>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="sr" aria-hidden="true" />
      <input type="hidden" name="_lang" value={lang} />
      <div className="agree">
        <b>
          {x.agreeT} <em style={{ color: 'var(--error)', fontStyle: 'normal' }}>*</em>
        </b>
        <div className="terms" tabIndex={0}>
          {x.terms}
        </div>
        <label className="chk">
          <input type="checkbox" name="agree" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> {x.agree}
        </label>
      </div>
      {state === 'fail' && (
        <p className="msg" role="alert" style={{ textAlign: 'center', fontSize: 'var(--fs-small)' }}>
          {x.fail}
        </p>
      )}
      <div className="form-actions">
        <Link className="btn btn-line" href={href(lang, 'support')}>
          {x.cancel}
        </Link>
        <button className="btn btn-brand" disabled={!agree || state === 'sending'}>
          {state === 'sending' ? x.sending : x.submit}
        </button>
      </div>
    </form>
  );
}
