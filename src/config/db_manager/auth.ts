export const getUserByUsernameQuery = `
  SELECT * FROM FlightUsers WHERE email = @email
`;

export const checkUserByContactEmailQuery = `
  SELECT * FROM FlightUsers WHERE contact = @contact OR email = @email
`;

export const createUserQuery = `
  INSERT INTO FlightUsers (email, contact, username, password, createdAt)
  VALUES (@email, @contact, @username, @password, @createdAt)
`;

export const getFlightUserByIdQuery = `
  SELECT username, email, contact
  FROM FlightUsers
  WHERE id = @id
`;

export const insertWalletAmount = `
  INSERT INTO FlightWaller (walletamount, userid)
  VALUES (@walletamount, @userid)
`;

export const getWalletByUserId = `
  SELECT walletamount, userid
  FROM FlightWaller
  WHERE userid = @userid
`;

export const updateWalletByUserId = `
  UPDATE FlightWaller
  SET walletamount = @walletamount
  WHERE userid = @userid
`;

export const getWalletByFlightUserId = `
  SELECT wallet FROM FlightWallet WHERE userid = @userid
`;

export const insertTransactionHistoryById = `
  INSERT INTO flightHistory (userid, price, type, date, isActive)
  VALUES (@userid, @price, @type, GETDATE(), @isActive)
`;

export const gettransactionByUserQuery = `
  SELECT id, type, price, date 
  FROM flightHistory 
  WHERE userid = @userid
`;
