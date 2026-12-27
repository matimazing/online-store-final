import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { loginAs, mockApi, renderApp } from './testUtils.jsx';

describe('Регистрация и вход', () => {
  beforeEach(() => {
    mockApi();
  });

  it('показывает ошибки валидации при пустой регистрации', async () => {
    const user = userEvent.setup();
    renderApp('/register');

    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(screen.getByText('Логин: минимум 3 символа')).toBeInTheDocument();
    expect(screen.getByText('Введите корректный email')).toBeInTheDocument();
    expect(screen.getByText('Необходимо согласие с условиями')).toBeInTheDocument();
  });

  it('регистрирует нового пользователя и открывает профиль', async () => {
    const user = userEvent.setup();
    renderApp('/register');

    await user.type(screen.getByLabelText('Логин'), 'newuser');
    await user.type(screen.getByLabelText('Email'), 'new@user.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret1');
    await user.selectOptions(screen.getByLabelText('Страна'), 'KZ');
    await user.click(screen.getByLabelText('Женский'));
    await user.click(screen.getByLabelText('Я согласен с условиями'));
    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Профиль' })).toBeInTheDocument();
    expect(screen.getByText('Логин: newuser')).toBeInTheDocument();
  });

  it('кнопка «Сбросить» очищает форму', async () => {
    const user = userEvent.setup();
    renderApp('/register');

    await user.type(screen.getByLabelText('Логин'), 'abc');
    await user.click(screen.getByRole('button', { name: 'Сбросить' }));

    expect(screen.getByLabelText('Логин')).toHaveValue('');
  });

  it('выполняет вход и открывает профиль', async () => {
    const user = userEvent.setup();
    renderApp('/login');

    await user.type(screen.getByLabelText('Логин'), 'mor_2314');
    await user.type(screen.getByLabelText('Пароль'), '83r5^_');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Профиль' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Выйти' })).toBeInTheDocument();
  });

  it('показывает ошибку, если логин или пароль неверны', async () => {
    const user = userEvent.setup();
    const fetchMock = mockApi();
    fetchMock.mockImplementationOnce(async () => ({ ok: false, status: 401, json: async () => ({}) }));
    renderApp('/login');

    await user.type(screen.getByLabelText('Логин'), 'wrong');
    await user.type(screen.getByLabelText('Пароль'), 'wrong');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Неверный логин или пароль')).toBeInTheDocument();
  });

  it('показывает ошибки валидации на форме входа', async () => {
    const user = userEvent.setup();
    renderApp('/login');

    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Введите логин')).toBeInTheDocument();
    expect(screen.getByText('Введите пароль')).toBeInTheDocument();
  });

  it('выход из аккаунта возвращает ссылку «Войти»', async () => {
    const user = userEvent.setup();
    loginAs();
    renderApp('/');

    await user.click(screen.getByRole('button', { name: 'Выйти' }));

    expect(screen.getByRole('link', { name: 'Войти' })).toBeInTheDocument();
  });
});
